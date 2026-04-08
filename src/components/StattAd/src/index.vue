<!--
 * @Author: zi_qi
 * @Date: 2023-03-29 17:37:08
 * @LastEditors: wdz
 * @LastEditTime: 2025-08-05 13:14:00
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'StartAd',
  }
</script>
<script setup lang="ts">
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'
  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.START])
  const ads = computed(() => adsManager.value.getAdsByWeightRandom(3))
</script>
<template>
  <div class="start_ad">
    <div class="adbox" v-for="ad in ads" :key="ad.id">
      <AdImage :ad="ad" />
    </div>
  </div>
</template>
<style lang="less" scoped>
  .start_ad {
    width: 100%;
    height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom));

    display: flex;
    flex-direction: column;
    align-items: center;
    .adbox {
      width: 100%;
      flex: 1;
      overflow: hidden;
    }
  }
</style>
