<script lang="ts">
  export default {
    name: 'MarqueeTextAd',
  }
</script>

<script lang="ts" setup>
  import { NoticeBar } from 'vant'
  import { computed } from 'vue'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import type { AdvertisementInfo } from '/@/models/ads'
  import { adStore } from '/@/store/modules/ads'

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.MARQUEE_TEXT])
  const ads = computed(() => adsManager.value.weightSortedAds)

  function hotJump(ad: AdvertisementInfo) {
    useAdJump(ad)
  }
</script>

<template>
  <div class="marquee-text-ad">
    <NoticeBar scrollable background="#262626" color="#bd60ec" v-if="ads?.length">
      <div>
        <template v-for="i in 20" :key="i">
          <span v-for="ad in ads" :key="ad.id" @click="hotJump(ad)"
            >{{ ad.name }}: {{ ad.link }}&nbsp;&nbsp;&nbsp;
          </span>
        </template>
      </div>
      <template #left-icon>
        <img src="/@/assets/marquee_ad_icon.png" alt="" class="marquee-text-ad-icon" />
      </template>
    </NoticeBar>
  </div>
</template>
<style lang="less" scoped>
  .marquee-text-ad {
    margin: 10px 14px 0;
    padding: 0 10px;
    object-fit: contain;
    border-radius: 15px;
    // background: rgba(0, 0, 0, 0.1);
    background: #262626;
    // border: solid 1px rgba(255, 82, 55, 0.25);
    // background-color: #ffe3de;
  }

  .marquee-text-ad-icon {
    width: 20px;
    height: 18px;
    padding-right: 6px;
  }

  .marquee-text-ad .van-notice-bar {
    padding-left: 0 !important;
    padding-top: 0 !important;
  }
</style>
