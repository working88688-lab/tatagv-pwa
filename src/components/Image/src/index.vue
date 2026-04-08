<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/Image/src/index.vue
 * @Date: 2021-10-22 23:10:44
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-12-11 09:12:08
 * @Description: 
-->
<script lang="ts">
  import { ref, watch } from 'vue';


  export default {
    name: 'Image',
  }
</script>

<script setup lang="ts">
  import { Image as VanImage } from 'vant';
import { initDefImage } from '/@/utils/ininDefImage';
import { load } from '/@/utils/loadImage';
  const props = withDefaults(
    defineProps<{
      src: string
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      width?: string
    }>(),
    {
      fit: 'cover',
      width: '480',
    }
  )
  const imgUrl = ref<string>(initDefImage())
  const getUrl = async (v: string) => {
    if (v) {
      imgUrl.value = await load(v)
    } else {
      imgUrl.value = initDefImage()
    }
  }

  watch(
    () => props.src,
    (v) => {
      if (v) {
        getUrl(v)
      }
    },
    {
      immediate: true,
    }
  )
  const ani = ref(false)
  const timer = ref()
  function loadFinsh() {
    timer.value = null
    if (imgUrl.value !== initDefImage()) {
      ani.value = true
      timer.value = setTimeout(() => {
        ani.value = false
      }, 1000)
    }
  }
</script>

<template>
  <div :class="{ animate__animated: ani, animate__zoomIn: ani }">
    <VanImage
      :src="imgUrl"
      :show-loading="false"
      :fit="props.fit"
      lazy-load
      @load="loadFinsh"
      v-lazy="imgUrl"
    />
  </div>
</template>

<style>
  .van-image {
    width: 100%;
    height: 100%;
  }
</style>
