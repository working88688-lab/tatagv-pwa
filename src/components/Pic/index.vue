<!--
 * @Author: lichunfeng
 * @Date: 2021-11-15 20:14:16 
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-05-14 15:08:51
 * @Description: 
-->
<template>
  <div class="imgBox" :class="{ avatar: isAvatar }">
    <img v-lazy="imgObj" class="cover-img" :style="{ 'object-fit': fit }" />
  </div>
</template>
<script lang="ts">
  export default {
    name: 'Image',
  }
</script>

<script lang="ts" setup>
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
  import defImageSrcH from '/@/assets1/images/base_ic_default_video.png'
  import defImageSrcV from '/@/assets1/images/base_ic_default_video_vertical.png'
  import default_ad from '/@/assets1/sys/bg_splash.jpg'
  import avatar from '/@/assets/sys/de_avatar.png'
  import { appStore } from '/@/store/modules/app'
  import { load } from './loadImage'

  const props = withDefaults(
    defineProps<{
      src: string
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      isVertical?: boolean
      isAvatar?: boolean
      isVipAcivityCard?: boolean
      ad?: boolean
    }>(),
    {
      src: '',
      fit: 'cover',
      isVertical: false,
      isAvatar: false,
    }
  )

  const imgUrl = ref<any>('')
  const domain = computed(() => appStore.getUserInfoState.imgDomain)

  const http = /(http|https):\/\/([\w.]+\/?)\S*/gi
  const path = computed(() => (http.test(props.src) ? props.src : domain.value + props.src))

  const imgObj = computed(() => {
    return {
      src: imgUrl.value,
      error: props.ad
        ? default_ad
        : props.isAvatar
        ? avatar
        : props.isVertical
        ? defImageSrcV
        : defImageSrcH,
      loading: props.ad ? default_ad : props.isVertical ? defImageSrcV : defImageSrcH,
    }
  })

  const getUrl = async () => {
    if (!props.src) return
    imgUrl.value = await load(`${path.value}`)
  }

  watch(
    () => props.src,
    () => {
      getUrl()
    }
  )

  onMounted(() => {
    getUrl()
  })
</script>

<style lang="less" scoped>
  .imgBox {
    width: 100%;
    height: 100%;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .avatar {
    border-radius: 50%;
  }
</style>
