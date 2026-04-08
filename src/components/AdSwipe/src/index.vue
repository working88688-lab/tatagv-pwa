<!--
 * @Author: zi_qi
 * @Date: 2022-03-03 15:29:45
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-22 16:33:13
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'AdSwipe',
  }
</script>
<script setup lang="ts">
  import { Swipe, SwipeItem } from 'vant'
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useComputedStyle } from '/@/hooks/web/useComputedStyle'
  import { adStore } from '/@/store/modules/ads'

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.TOP_BANNER] ?? [])
  const ads = computed(() => adsManager.value.weightSortedAds)

  const adStyle1 = computed(() => useComputedStyle(100, 0.6))
  const adStyle2 = computed(() => useComputedStyle(100, 0.55))
</script>

<template>
  <div class="ad_box" v-if="ads.length" :style="adStyle1">
    <Swipe autoplay="3000" :showIndicators="true" :paginattion="true">
      <SwipeItem v-for="ad in ads" :key="ad.id">
        <div class="aditem" :style="adStyle2">
          <AdImage :ad="ad" />
        </div>
      </SwipeItem>
    </Swipe>
    <div class="yuanhu">
      <img src="/@/assets/entry/adh.png" alt="" />
    </div>
  </div>
</template>

<style lang="less" scoped>
  .ad_box {
    overflow: hidden;
    position: relative;
    .yuanhu {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 31px;
      width: 100%;

      img {
        width: 100%;
        height: 100%;
      }
    }
    .aditem {
      overflow: hidden;
    }
  }
</style>

<style lang="less">
  .ad_box {
    .van-swipe {
      .van-swipe__indicators {
        margin-bottom: 10px;
        .van-swipe__indicator {
          width: 8px;
          height: 3px;
          background: #fff;
          opacity: 0.6;
          border-radius: 0;
        }
        .van-swipe__indicator--active {
          background: #fbde0b;
        }
      }
    }
  }
</style>
