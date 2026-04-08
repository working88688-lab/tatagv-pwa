<!--
 * @Author: zi_qi
 * @Date: 2021-12-29 20:32:59
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-12-11 09:10:49
 * @Description: 
-->
<script lang="ts" setup>
  import { Uploader, UploaderFileListItem } from 'vant'
  import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import { computed, ref, watch } from 'vue'
  import { load } from '/@/utils/loadImage'
  const props = defineProps<{ limit: number; preview?: string }>()
  const preview = computed(() => props.preview)
  const url = ref('')
  const emits = defineEmits<{
    (event: 'fileSuccess', data: string): void
  }>()
  const limit = computed(() => props.limit)
  const fileList = ref<UploaderFileListItem[]>([])

  const upLoaderImg = async (file: any) => {
    const formData = new FormData()
    formData.append('file', file.file)
    try {
      file.status = 'uploading'
      file.message = '上传中'
      const res = await uploadImg(formData as any)

      emits('fileSuccess', res.fileName)
      file.status = 'success'
      file.message = '上传成功'
    } catch (e) {
      file.status = 'failed'
      file.message = '上传失败'
    }
  }
  function afterRead(file: File | any) {
    upLoaderImg(file)
  }
  const getUrl = async () => {
    if (!preview.value) {
      return
    }
    url.value = await load(`${preview.value}`)
    fileList.value = [{ url: url.value, isImage: true }]
  }
  watch(
    () => props.preview,
    (v) => {
      getUrl()
    },
    {
      immediate: true,
    }
  )
</script>

<template>
  <div class="up_imgs">
    <Uploader v-model="fileList" :after-read="afterRead" multiple :max-count="limit" />
  </div>
</template>

<style lang="less">
  .up_imgs {
    height: 100px;

    .van-uploader__wrapper {
      width: 220px;
      height: 100px;
      border-radius: 5px;
      overflow: hidden;

      .van-uploader__upload {
        width: 100%;
        height: 100px;
        margin: 0 auto;
      }

      .van-uploader__preview {
        width: 220px;
        height: 100px;
        margin: 0;
        padding: 0;

        .van-image {
          width: 220px;
          height: 100px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
</style>
