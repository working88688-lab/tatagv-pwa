<!--
 * @Author: zi_qi
 * @Date: 2022-03-15 20:21:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-12-11 09:12:59
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'NoCacheImg',
  }
</script>
<script lang="ts" setup>
  import { Image as VanImage } from 'vant';
import { computed, onBeforeMount, ref } from 'vue';
import { appStore } from '/@/store/modules/app';
import { initDefImage } from '/@/utils/ininDefImage';
import { load } from '/@/utils/loadImage';
  const props = withDefaults(
    defineProps<{
      src?: string
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      isVertical?: boolean
      isAvatar?: boolean
      width?: string
    }>(),
    {
      fit: 'cover',
      isVertical: false,
      isAvatar: false,
      width: '320',
    }
  )
  const emits = defineEmits<{
    (event: 'loadFinish'): void
  }>()

  const imgUrl = ref<string>(initDefImage())

  const fullSrc = computed(() => {
    if (!props.src) return ''
    const isHttpStart = props.src.startsWith('http')
    const isGif = props.src.endsWith('.gif')
    if (isHttpStart && isGif) return props.src
    if (isGif) return `${appStore.getBaseImageDomain}${props.src}`
    if (isHttpStart) return `${props.src}_${props.width}`
    return `${appStore.getBaseImageDomain}${props.src}`
  })

  const getUrl = async () => {
    if (!props.src) return

    imgUrl.value = await load(fullSrc.value)
    emits('loadFinish')
  }

  onBeforeMount(getUrl)
</script>

<template>
  <VanImage :src="imgUrl" :fit="props.fit" v-lazy="imgUrl" />
</template>

<style>
  .van-image {
    width: 100%;
    height: 100%;
  }
</style>
