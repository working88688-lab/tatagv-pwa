<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/Avatar/src/index.vue
 * @Date: 2021-09-22 16:52:08
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-02 11:52:50
 * @Description: 
-->
<script lang="ts">
  import { computed, onUnmounted, watch } from 'vue'
import { filesStore } from '/@/store/modules/files'
import { getFileMD5Path } from '/@/utils'
import { initDefImage } from '/@/utils/ininDefImage'
  export default {
    name: 'Avatar',
  }
</script>

<script setup lang="ts">
  import { Image as VanImage } from 'vant'


  const props = withDefaults(
    defineProps<{
      src: string | null
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
    }>(),
    {
      fit: 'cover',
    }
  )

  const key = computed(() => (props.src ? getFileMD5Path(props.src) : ''))

  const fetchAction = () => {
    if (props.src) {
      filesStore.fetchFile({ key: key.value, src: props.src })
    }
  }
  fetchAction()

  const image = computed(() => {
    if (props.src) {
      return filesStore.getFiles.get(key.value)?.file || initDefImage(false,true)
    }
    return initDefImage(false,true)
  })

  watch(
    () => props.src,
    () => {
      fetchAction()
    },
    { deep: true }
  )
  onUnmounted(() => {
    filesStore.updateFileQuote({
      key: key.value,
    })
  })
</script>

<template>
  <VanImage :src="image" :fit="props.fit" data-src="" class="b_avatar" />
</template>
<style lang="less" scoped>
  .b_avatar {
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 100%;
  }
</style>
