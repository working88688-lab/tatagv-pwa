<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/AdImage/src/Image/index.vue
 * @Date: 2021-10-22 23:10:44
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-30 10:21:31
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'AdImage',
  }
</script>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAdExposure } from '../../../modules/dataReport/useAdExposure'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import type { AdvertisementInfo } from '/@/models/ads'
  const props = withDefaults(
    defineProps<{
      ad: AdvertisementInfo
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      info?: boolean
      mask?: boolean
    }>(),
    {
      fit: 'cover',
      info: false,
      mask: false,
    }
  )

  const emits = defineEmits<{
    (event: 'loadFinish'): void
  }>()

  const click = () => {
    useAdJump(props.ad)
  }
  const route = useRoute()
  const imgRef = ref<HTMLImageElement>()
  useAdExposure({
    ad: props.ad,
    elRef: imgRef,
    route,
  })
</script>

<template>
  <div ref="imgRef" class="ad_img" @click.stop="click">
    <NoCacheImg :src="props.ad.adInformation.adImagePath" @loadFinish="emits('loadFinish')" />
    <div class="info" v-if="props.info">
      <div class="t">广告</div>
    </div>
    <div class="mask" v-if="props.mask"></div>
  </div>
</template>

<style lang="less" scoped>
  .ad_img {
    width: 100%;
    height: 100%;
    position: relative;
    img {
      width: 100%;
      height: 100%;
    }
    .info {
      position: absolute;
      height: 30px;
      bottom: 6px;
      left: 15px;
      z-index: 55;
      .t {
        width: 42px;
        height: 21px;
        background: #fe004e;
        line-height: 21px;
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #ffffff;
        letter-spacing: 0;
      }
      .h {
        height: 24px;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #000;
        letter-spacing: 0;
        color: #ffffff;
        line-height: 24px;
      }
    }
    .mask {
      width: 400px;
      height: 96px;
      transform: scaleY(-1);
      background-image: linear-gradient(180deg, #0f0f0f 5%, rgba(0, 0, 0, 0) 88%);
      position: absolute;
      bottom: 0;
    }
  }
</style>
