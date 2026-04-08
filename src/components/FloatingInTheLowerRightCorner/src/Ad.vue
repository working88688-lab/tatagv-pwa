<!--
 * @Author: zi_qi
 * @Date: 2023-05-06 17:39:34
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-03-13 19:33:04
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'AD',
  }
</script>
<script setup lang="ts">
  import { computed } from 'vue'
  import { adStore } from '/@/store/modules/ads'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'

  // 直接从广告管理器获取广告
  const currentAd = computed(
    () =>
      adStore.getAdsManagers[AdPlaceEnum.FLOATING_ICON_BOTTOM_RIGHT]?.getAdByWeightRandom() || null
  )
</script>
<template>
  <div class="ad-wrap" v-if="currentAd">
    <div class="ad-img-wrap">
      <AdImage :ad="currentAd" fit="fill" />
    </div>
  </div>
</template>
<style lang="less" scoped>
  .ad-wrap {
    position: relative;
    width: 100%;
    display: grid;
    grid-template: auto / 1fr;
    justify-items: start;
    row-gap: 10px;
    padding-top: 9px;
  }
  .ad-img-wrap {
    width: calc(100% - 10px);
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
  }

  // .close {
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   background: url('/@/assets/home/ic_close.png') no-repeat center center;
  //   background-size: 100% 100%;
  //   width: 20px;
  //   height: 20px;
  // }

  // .close i {
  //   // display: inline-block;
  //   // width: 20px;
  //   // height: 20px;
  //   // font-size: 18px;
  //   // z-index: 1;
  //   // color: rgba(0, 0, 0, 0.6);
  // }
</style>
