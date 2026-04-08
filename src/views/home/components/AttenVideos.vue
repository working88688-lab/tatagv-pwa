<script lang="ts">
  export default {
    name: 'AttenVideos',
  }
</script>
<script setup lang="ts">
  import { computed, onMounted, watch } from 'vue'
  import { useFetchAttenvideos } from '/@/apiFetchHooks/home'
  import { AdImage } from '/@/components/AdImage'
  import { PlayCell } from '/@/components/PlayCell'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'
  import { appStore } from '/@/store/modules/app'

  const { ...config } = useFetchAttenvideos()

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INSERT_IMAGE])

  onMounted(() => {
    config.run()
  })
  watch(
    () => appStore.getAttentionRefresh,
    (v) => {
      if (v.t) {
        config.refresh()
      }
    }
  )
</script>
<template>
  <div class="atten">
    <div class="notice" v-if="!config.dataList.value.length">为你推荐部分优质用户</div>
    <div class="list" v-if="!config.dataList.value.length">
      <template v-for="(video, index) in config.data.value?.recommendList" :key="video.videoId">
        <PlayCell :video="video" :classifyId="0" />
        <div class="ad-wrap" v-if="adsManager.isRenderAd(index)">
          <AdImage :ad="adsManager.getAdByWeightRandom()!" />
          <span>广告</span>
        </div>
      </template>
    </div>
    <PullRefreshList :config="config" v-else>
      <div class="list list1">
        <template v-for="(video, index) in config.dataList.value" :key="video.videoId">
          <PlayCell :video="video" :classifyId="0" />
          <div class="ad-wrap" v-if="adsManager.isRenderAd(index)">
            <AdImage :ad="adsManager.getAdByWeightRandom()!" />
            <span>广告</span>
          </div>
        </template>
      </div>
    </PullRefreshList>
  </div>
</template>
<style lang="less" scoped>
  .atten {
    .notice {
      width: 372px;
      margin: 20px auto 0;
      opacity: 0.8;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0.44px;
      padding-bottom: 10px;
      border-bottom: 1px solid #292a31;
    }
    .list1 {
      margin-top: 20px;
    }
  }

  .ad-wrap {
    position: relative;
    padding: 0 13px 12px 13px;
    span {
      display: inline-block;
      position: absolute;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      font-size: 10px;
      padding: 2px;
      border-radius: 5px;
    }
  }
</style>
