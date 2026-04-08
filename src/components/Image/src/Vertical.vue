<!--
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/components/Image/src/Vertical.vue
 * @Date: 2021-11-10 16:57:14
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-30 11:11:09
 * @Description: 
-->
<script lang="ts">
  import { computed, onUnmounted, watch } from 'vue';
import { filesStore } from '/@/store/modules/files';
import { getFileMD5Path } from '/@/utils';
  export default {
    name: 'VerticalImage',
  }
</script>

<script setup lang="ts">
  import { Image as VanImage } from 'vant';
import { initDefImage } from '/@/utils/ininDefImage';
  const props = withDefaults(
    defineProps<{
      src: string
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
      return filesStore.getFiles.get(key.value)?.file || initDefImage(true)
    }
    return initDefImage(true)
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
  <VanImage :src="image" lazy-load :fit="props.fit" v-lazy="image" />
</template>

<style>
  .van-image {
    height: 100%;
  }
</style>
