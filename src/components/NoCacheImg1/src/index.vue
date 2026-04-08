<!--
 * @Author: zi_qi
 * @Date: 2022-03-15 20:21:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-12-11 09:13:14
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'NoCacheImg1',
  }
</script>
<script lang="ts" setup>
  import { Image as VanImage } from 'vant';
import { ref, watch } from 'vue';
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
  const imgUrl = ref<string>(initDefImage())
  const getUrl = async (v: string) => {
    // const arr = v.split('.')
    // const last = arr[arr.length - 1]
    // const str = v.replace(`.${last}`, '')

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
</script>

<template>
  <div>
    <VanImage :src="imgUrl" :show-loading="false" :fit="props.fit" lazy-load v-lazy="imgUrl" />
  </div>
</template>

<style>
  .van-image {
    height: 100%;
  }
</style>
