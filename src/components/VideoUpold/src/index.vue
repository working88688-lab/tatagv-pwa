<!--
 * @Author: lichunfeng
 * @Date: 2021-07-27 17:47:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-22 16:06:01
 * @Description: 
-->
<template>
  <uploader
    :key="reIdx"
    :options="options"
    :file-status-text="statusText"
    class="uploader-example"
    @file-added="fileAdd"
    @filesAdded="filesAdded"
    @fileRemoved="fileRemoved"
    @file-success="fileSuccess"
  >
    <uploader-unsupport />
    <uploader-drop>
      <div class="dropBox">
        <uploader-btn :attrs="attrs">+</uploader-btn>
        <div v-show="showVideo" class="view">
          <video
            ref="myVideo"
            class="video-js vjs-default-skin vjs-big-play-centered"
            webkit-playsinline="true"
            playsInline
          ></video>
        </div>
      </div>
    </uploader-drop>
    <uploader-list />
  </uploader>
</template>

<script lang="ts">
  export default {
    name: 'VideoUp',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onBeforeUnmount } from 'vue'
  import { Toast } from 'vant'
  import Video from 'video.js'
  import { appStore } from '/@/store/modules/app'
  import SparkMD5 from 'spark-md5'
  import { useUploadOk } from '/@/apiFetchHooks/sys/uploader'

  const props = withDefaults(
    defineProps<{
      multiple?: boolean
    }>(),
    {
      multiple: false,
    }
  )
  const emits = defineEmits<{
    (event: 'uploadStart'): void
    (event: 'upCancle'): void
    (event: 'fileSuccess', data: any): void
  }>()

  const { run: uploadOk } = useUploadOk()

  const myVideo = ref<any>(null)
  const player = ref<any>(null)
  const showVideo = ref(false)
  const videoUrl = ref('')
  const maxSize = ref(150)
  const minTime = ref(20)
  const reIdx = ref(0)
  const videoOptions = computed(() => {
    return {
      autoplay: false,
      preload: 'auto',
      controls: true,
      sources: [
        {
          src: videoUrl.value,
          type: 'video/mp4',
        },
      ],
      controlBar: {
        children: [
          { name: 'playToggle' },
          { name: 'progressControl' },
          { name: 'FullscreenToggle' },
        ],
      },
    }
  })

  const playTime = ref<any>(undefined)
  const trackId = ref<any>(undefined)
  const taskId = ref<any>(undefined)
  const options = computed(() => {
    return {
      target: '/file/upload/video',
      testChunks: false,
      forceChunkSize: true,
      chunkSize: 2 * 1024 * 1024,
      query: uploadQuery,
      // simultaneousUploads: 1,
      maxChunkRetries: 3,
      singleFile: !props.multiple,
      headers: {
        Authorization: appStore.getTokenState,
      },
      processResponse: (result: any, cb: any, file: any) => {
        let res = JSON.parse(result)
        if (res.code == 200) {
          cb(null, result)
        } else {
          Toast.fail(res.msg)
          file.pause()
          emits('upCancle')
        }
      },
    }
  })
  const attrs = reactive({
    accept: '.mp4',
  })
  const statusText = {
    success: '成功了',
    error: '出错了',
    uploading: '上传中',
    paused: '暂停中',
    waiting: '等待中',
  }

  /**
   * 上传视频-添加视频的回调
   */
  const fileAdd = (file: any) => {
    file.pause()
    let fileurl = URL.createObjectURL(file.file)
    videoUrl.value = fileurl
    showVideo.value = true
    if (player.value) {
      player.value.src({
        src: videoUrl.value,
        type: 'video/mp4',
      })
    } else {
      player.value = Video(myVideo.value, videoOptions.value)
    }
    let audioElement = new Audio(fileurl)
    audioElement.addEventListener('loadedmetadata', (_event) => {
      playTime.value = parseInt(audioElement.duration)
      if (maxSize.value * 1024 * 1024 < file.size || playTime.value < minTime.value) {
        Toast.success(`视频不能大于${maxSize.value}兆，且时长不低于${minTime.value}秒`)
        reIdx.value++
        showVideo.value = false
        player.value = null
      } else {
        emits('uploadStart')
        generateTaskId(file)
      }
    })
  }

  const filesAdded = (files: any, fileList: any) => {
    console.log(files, fileList)
  }

  const fileRemoved = (files: any, fileList: any) => {
    showVideo.value = false
    emits('upCancle')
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
      let data = Object.assign(
        {
          playTime: playTime.value,
          size: file.size,
          videoUrl: res.data.videoUri,
        },
        params
      )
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

  onBeforeUnmount(() => {
    player.value?.dispose()
  })
</script>

<style lang="less" scoped>
  .uploader-example {
    width: 100%;
    margin: 5px auto;
    font-size: 12px;
    color: #333;
    :deep(.uploader-drop) {
      border: none;
      background: none;
      padding-left: 0;
      padding-right: 0;
      .dropBox {
        background: none;
      }
      // background-color: #fff;
    }
  }

  :deep(.uploader-file-actions) {
    width: 15%;
    display: flex;
    align-items: center;
    span {
      margin-top: 0;
    }
  }
  :deep(.uploader-file) {
    border: none;
  }
  :deep(.uploader-file-progress) {
    background: steelblue;
  }
  :deep(.uploader-file-info) {
    display: flex;
    color: #fff;
  }
  .dropBox {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    background: #fff;
    .uploader-btn {
      width: 116px;
      height: 116px;
      padding: 0;
      border: none;
      font-size: 30px;
      margin-right: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #262736;
      color: #fff;
      border-radius: 5px;
    }
    .view {
      width: 116px;
      height: 116px;
    }
  }

  :deep(.video-js) {
    width: 100%;
    height: 100%;
  }
  :deep(.vjs-paused .vjs-big-play-button, .vjs-paused.vjs-has-started .vjs-big-play-button) {
    display: block;
  }
  :deep(.video-js button.vjs-big-play-button) {
    margin: auto;
    width: 50px;
    height: 50px;
    border: none;
    border-radius: 50%;
  }
</style>
