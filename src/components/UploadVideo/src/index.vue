<!--
 * @Author: lichunfeng
 * @Date: 2021-07-27 17:47:58
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-01-03 18:48:00
 * @Description: 
-->
<template>
  <uploader
    :options="options"
    :file-status-text="statusText"
    class="uploader-example"
    @file-added="fileAdd"
    @file-success="fileSuccess"
  >
    <uploader-unsupport />
    <uploader-drop>
      <uploader-btn :attrs="attrs">选择视频</uploader-btn>
    </uploader-drop>
    <uploader-list />
  </uploader>
</template>

<script lang="ts">
  export default {
    name: 'UploadVideo',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed } from 'vue'
  import { Toast } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import SparkMD5 from 'spark-md5'
  import { useUploadOk } from '/@/apiFetchHooks/sys/uploader'
  const emits = defineEmits<{
    (event: 'uploadStart'): void
    (event: 'fileSuccess', data: any): void
  }>()
  const props = defineProps<{ videoMark: number }>()
  const videoMark = computed(() => props.videoMark)
  const { run: uploadOk } = useUploadOk()

  const playTime = ref<any>(undefined)
  const trackId = ref<any>(undefined)
  const taskId = ref<any>(undefined)
  const file1 = ref<any>()
  const options = computed(() => {
    return {
      target: '/file/upload/video',
      testChunks: false,
      forceChunkSize: true,
      chunkSize: 0.5 * 1024 * 1024,
      query: uploadQuery,
      simultaneousUploads: 2,
      maxChunkRetries: 3,
      singleFile: true,
      headers: {
        Authorization: appStore.getTokenState,
      },
      processResponse: (result: any, cb: any) => {
        let res = JSON.parse(result)
        if (res.code == 200) {
          cb(null, result)
        } else {
          Toast.fail(res.msg)
        }
      },
    }
  })
  const attrs = reactive({
    accept: '.mp4',
  })
  const statusText = {
    success: '上传成功',
    error: '出错了',
    uploading: '上传中',
    paused: '暂停中',
    waiting: '等待中',
  }
  /**
   * 上传视频-添加视频的回调
   */
  const fileAdd = (file: any) => {
    generateTaskId(file)
    file1.value = file
    let fileurl = URL.createObjectURL(file.file)
    let audioElement = new Audio(fileurl)
    audioElement.addEventListener('loadedmetadata', (_event) => {
      playTime.value = parseInt(audioElement.duration)
      const lang = playTime.value < 300 || playTime.value > 1800 || file.size > 471859200
      const short = playTime.value > 300 || file.size > 78643200
      if ((lang && videoMark.value === 1) || (short && videoMark.value === 2)) {
        Toast.fail('文件不在范围内')
        file1.value.cancel()
      } else {
        emits('uploadStart')
      }
    })
  }

  /**
   * 上传视频-点击上传视频
   */
  const fileSuccess = async (rootFile: any, file: any, message: any, chunk: any) => {
    let res = JSON.parse(message)
    let params = {
      checkSum: taskId.value,
      id: res.data.id,
      title: file.name,
    }
    try {
      await uploadOk(params)
      Toast.success('上传成功')
      let data = Object.assign({
        playTime: playTime.value,
        size: file.size,
        videoUrl: res.data.videoUri,
        checkSum: taskId.value,
        id: res.data.id,
      })
      emits('fileSuccess', data)
    } catch (err) {
      Toast.fail('selComplete错误')
    }
  }
  /**
   * 上传视频-生成其他参数【每次上传更新片序列号（pos），taskId（唯一值），类型（type）】
   */
  const uploadQuery = (file: any, chunk: any) => {
    return {
      pos: chunk.offset,
      taskId: trackId.value,
      id: trackId.value,
      type: '1',
    }
  }

  /**
   * 上传视频-每次数据改变时生成新的taskId
   */
  const generateTaskId = (file: any) => {
    let fileReader = new FileReader()
    let md5 = ''
    file.pause()
    fileReader.readAsArrayBuffer(file.file)
    fileReader.onload = (e: any) => {
      if (file.size != e.target.result.byteLength) {
        Toast.fail('Browser reported success but could not read the file until the end.')
        return
      }
      md5 = SparkMD5.ArrayBuffer.hash(e.target.result)
      trackId.value = md5 + new Date().getTime()
      taskId.value = md5
      file.uniqueIdentifier = md5
      file.resume()
    }
    fileReader.onerror = function () {
      Toast.fail(
        'FileReader onerror was triggered, maybe the browser aborted due to high memory usage.'
      )
    }
  }
</script>

<style lang="less">
  .uploader-example {
    width: 100%;
    padding: 15px;
    margin: 40px auto 0;
    font-size: 12px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);
  }
  .uploader-example .uploader-btn {
    margin-right: 4px;
  }
  .uploader-example .uploader-list {
    max-height: 440px;
    overflow: auto;
    overflow-x: hidden;
    overflow-y: auto;
    background: #f3f3f3;
  }
</style>
