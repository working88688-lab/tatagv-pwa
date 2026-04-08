<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/views/play/coms/Ad.vue
 * @Date: 2021-11-23 12:26:56
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 14:14:02
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PlayAd',
  }
</script>
<script lang="ts" setup>
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'
  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INSERT_IMAGE])
  const ad = computed(() => adsManager.value.getAdByWeightRandom())
</script>

<template>
  <div class="ad" v-if="ad">
    <AdImage :ad="ad" />
    <div class="noti">广告</div>
  </div>
</template>

<style lang="less" scoped>
  .ad {
    margin: 20px auto 0;
    width: 372px;
    height: 108px;
    overflow: hidden;
    border-radius: 5px;
    position: relative;
    & > div {
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: 5px;
    }
    .noti {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      width: max-content;
      height: max-content;
      position: absolute;
      padding: 0 3px;
      border-radius: 2px;
      top: 9px;
      right: 9px;
      background: rgba(0, 0, 0, 0.7);
    }
  }
</style>
