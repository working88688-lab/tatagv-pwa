<script lang="ts">
  export default {
    name: 'AppAd',
  }
</script>

<script lang="ts" setup>
  import { AdvertisementInfo } from '/@/models/ads'
  import { AdImage } from '/@/components/AdImage'

  const props = defineProps<{
    ad: AdvertisementInfo
  }>()
</script>

<template>
  <div class="ad">
    <div class="ad-image">
      <AdImage :ad="props.ad" />
    </div>
    <div class="name van-ellipsis">{{ props.ad.name }}</div>
  </div>
</template>

<style lang="less" scoped>
  .ad {
    position: relative;
    width: 100%;
    display: grid;
    grid-template: auto auto / 1fr;

    .ad-image {
      width: 100%;
      aspect-ratio: 1/1;
      border-radius: 10px;
      overflow: hidden;
      margin-top: 10px;
    }
    .name {
      font-size: 13px;
      color: #ffffff;
      margin-top: 10px;
    }
  }
</style>
