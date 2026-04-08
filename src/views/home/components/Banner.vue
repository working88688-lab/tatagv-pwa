<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 16:43:42
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 10:03:12
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Banner',
  }
</script>
<script setup lang="ts">
  import { Swipe, SwipeItem } from 'vant'
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'
  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.TOP_BANNER])
  const ads = computed(() => adsManager.value.weightSortedAds)
</script>
<template>
  <div class="banner" v-if="ads.length">
    <Swipe autoplay="3000" :showIndicators="true" :paginattion="true">
      <SwipeItem v-for="ad in ads" :key="ad.id">
        <div class="aditem">
          <AdImage :ad="ad" />
        </div>
      </SwipeItem>
    </Swipe>
  </div>
</template>
<style lang="less" scoped>
  .banner {
    width: 400px;
    height: 220px;
    .aditem {
      width: 400px;
      height: 220px;
      & > div {
        width: 100%;
        height: 100%;
      }
    }
  }
</style>
<style lang="less">
  .banner {
    .van-swipe {
      .van-swipe__indicators {
        margin-bottom: 10px;
        left: 70%;
        transform: translate(-70%);
        .van-swipe__indicator {
          width: 20px;
          height: 2px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 0;
        }
        .van-swipe__indicator--active {
          background: #9c78f2;
        }
      }
    }
  }
</style>
