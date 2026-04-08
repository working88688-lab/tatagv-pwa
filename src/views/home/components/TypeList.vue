<!--
 * @Author: zi_qi
 * @Date: 2023-03-01 15:02:37
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 21:12:56
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'TypeList',
  }
</script>
<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { useFetchClassVideo } from '/@/apiFetchHooks/home'
  import { AdImage } from '/@/components/AdImage'
  import { PlayCell } from '/@/components/PlayCell'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INSERT_IMAGE])

  const props = defineProps<{
    classifyId: number
  }>()
  const sortType = ref(1)
  const { fetchParams, ...config } = useFetchClassVideo({
    classifyId: props.classifyId,
    sortType: sortType.value,
  })

  function handleChange(s: number) {
    if (s === fetchParams.sortType) return
    fetchParams.sortType = s
    sortType.value = s
    config.refresh()
  }
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <div class="sort">
    <div class="btn" @click="handleChange(1)" :class="{ active: sortType === 1 }">最新</div>
    <div class="btn" @click="handleChange(2)" :class="{ active: sortType === 2 }">最热</div>
  </div>
  <PullRefreshList :config="config">
    <div class="list">
      <template v-for="(video, index) in config.dataList.value" :key="video.videoId">
        <PlayCell :video="video" :classifyId="props.classifyId" />
        <div class="ad-wrap" v-if="adsManager.isRenderAd(index)">
          <AdImage :ad="adsManager.getAdByWeightRandom()!" />
          <span>广告</span>
        </div>
      </template>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .sort {
    display: flex;
    margin: 15px 0 15px 14px;
    .btn {
      width: 48px;
      height: 21px;
      line-height: 21px;
      border: 1px solid #808080;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #808080;
      letter-spacing: 0;
      margin-right: 12px;
    }
    .active {
      background: #b93fff;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      letter-spacing: 0;
      border: 1px solid #b93fff;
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
