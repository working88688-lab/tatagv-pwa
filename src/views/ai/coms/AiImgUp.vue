<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: lichunfeng
 * @LastEditTime: 2024-01-15 09:53:25
 * @Description: 
-->
<script lang="ts">
  // import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import { customizeStencil } from '/@/apiFetchHooks/ai'
  export default {
    name: 'AiImgUp',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Toast, Icon, Uploader } from 'vant'

  const props = defineProps<{
    type?: number
  }>()

  const emits = defineEmits<{
    (event: 'uploaded', data: any): void
  }>()

  const postParams = reactive<any>({
    file: null,
    originalImg: undefined,
    stencilId: undefined,
  })

  const imgList = ref([])
  const upedImgList = ref<any>([])
  const imgFile = ref<any>(null)
  function afterRead(file: any) {
    if (file.length == undefined) {
      upImg(file)
    } else {
      for (var i = 0; i < file.length; i++) {
        upImg(file[i])
      }
    }
  }

  function onOversize(file: any) {
    Toast.fail('该文件大小超过2MB,请重新选择!')
  }

  function deleteImg(file: any) {
    postParams.file = null
    emits('uploaded', postParams)
    return true
  }

  async function upImg(file: any) {
    file.status = 'uploading'
    file.message = '上传中...'
    const formData = new FormData()
    formData.append('file', file.file)
    try {
      if (props.type == 4) {
        const data = await customizeStencil(formData as any)
        postParams.orderNo = data.orderNo
        // postParams.originalImg = data.originalImg
      }
      // if (props.type != 0 && props.type != 4) {
      //   const res = await uploadImg(formData as any)
      //   postParams.originalImg = res.fileName
      // }
      file.status = 'success'
      file.message = '上传成功'
      postParams.file = file.file
      emits('uploaded', postParams)
    } catch (e: any) {
      file.status = 'failed'
      Toast.fail(e.response.data.msg)
      // Toast.fail('上传失败请重试')
    }
  }
</script>
<template>
  <div class="aiImgUp">
    <Uploader
      v-model="imgList"
      max-count="1"
      :after-read="afterRead"
      :max-size="2 * 1024 * 1024"
      accept="image/png, image/jpeg"
      @oversize="onOversize"
      :before-delete="deleteImg"
      reupload
    >
      <slot>
        <div class="addBtn">
          <Icon name="plus" class="addIcon" />
        </div>
      </slot>
    </Uploader>
  </div>
</template>
<style lang="less">
  .aiImgUp {
    width: 345px;
    height: 190px;
    display: flex;
    margin: 0 auto;
    justify-content: center;
    align-items: center;
    img {
      width: 100%;
      height: 100%;
    }
    .van-image {
      width: 345px;
      height: 190px;
    }
    .addBtn {
      width: 345px;
      height: 190px;
      border-radius: 5px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #212326;
      // border: dashed 1px rgba(255, 255, 255, 0.2);
      .addIcon {
        font-size: 25px;
        color: #ced1d0;
      }
    }
  }
</style>
