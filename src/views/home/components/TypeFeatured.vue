<!--
 * @Author: zi_qi
 * @Date: 2023-03-01 15:03:31
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-08 10:50:47
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'TypeFeatured',
  }
</script>
<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useFetchHomeRemday, useFetchHomeStation1 } from '/@/apiFetchHooks/home'
  import { AdImage } from '/@/components/AdImage'
  import { PlayCell } from '/@/components/PlayCell'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { Type1, Type2, Type3, Type4 } from '/@/components/StationTems'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INSERT_IMAGE])

  const props = defineProps<{
    classifyId?: number
    position?: number
  }>()
  const { data, run } = useFetchHomeStation1()
  const { ...config } = useFetchHomeRemday()
  function initStationTem(type: number) {
    switch (type) {
      case 1:
        return Type1
      case 2:
        return Type2
      case 3:
        return Type3
      case 4:
        return Type4
      case 5:
        return Type4
      case 6:
        return Type4
    }
  }
  onMounted(() => {
    run({ classifyId: props.classifyId, position: props.position || 1 })
    config.run()
  })
</script>
<template>
  <div class="stations">
    <div class="station" v-for="station in data?.data">
      <Component :is="initStationTem(station.type)" :station="station" />
    </div>
    <PullRefreshList :config="config" v-if="data?.data && classifyId">
      <div class="list">
        <template v-for="(video, index) in config.dataList.value" :key="video.videoId">
          <PlayCell :video="video" :classifyId="classifyId" />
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
  .list {
    margin-top: 20px;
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
