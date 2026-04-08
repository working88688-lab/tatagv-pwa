<!--
 * @Author: zi_qi
 * @Date: 2022-06-29 10:10:13
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 14:13:36
 * @Description: 
-->
<script lang="ts">
  export default {
    name: StationMorePageEnum.name,
  }
</script>
<script setup lang="ts">
  import { Icon, Sticky } from 'vant'
  import { computed, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useStationMore } from '/@/apiFetchHooks/home'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VerticalCell, VideoCell } from '/@/components/VideoCell'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { StationMorePageEnum } from '/@/enums/homePageEnum'
  import Page from '/@/layouts/page'
  import { adStore } from '/@/store/modules/ads'

  const route = useRoute()
  const stationId = computed(() => Number(route.params.id))
  const type = computed(() => Number(route.query.s))
  const stationName = computed(() => route.query.t)
  const { ...config } = useStationMore(stationId.value)
  const router = useRouter()

  const adsManagerThree = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.THREE_COLUMN_WATERFALL_VERTICAL]
  )

  const adsManagerTwo = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.TWO_COLUMN_WATERFALL_VERTICAL]
  )

  function handleBack() {
    router.back()
  }
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="box" :class="{ vvv: type === 2 }">
        <div class="back" @click="handleBack">
          <Icon name="arrow-left" color="#fff" size="24" />
        </div>
        <div class="ttt">{{ stationName }}</div>
      </div>
    </Sticky>
    <PullRefreshList :config="config">
      <div :class="type === 1 ? 'hlist' : 'vlist'">
        <div class="video" v-for="(video, index) in config.dataList.value">
          <VerticalCell :video="video" :shortVideos="config.dataList.value" v-if="type !== 1" />
          <VideoCell :video="video" v-else />
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .box {
    height: 50px;
    width: 400px;
    background-image: linear-gradient(270deg, #ad54ae 0%, #5265b0 100%);
    line-height: 50px;
    position: relative;

    .ttt {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
    }

    .back {
      width: 10px;
      height: 20px;
      position: absolute;
      left: 12px;
      top: 4px;
    }
  }

  .vvv {
    background-image: none;
    background: #14151d;
  }

  .hlist {
    width: 372px;
    margin: 15px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }

  .vlist {
    width: 372px;
    margin: 15px auto 0;
    display: grid;
    grid-template-columns: repeat(3, 119px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }

  .ad-image {
    aspect-ratio: 230 / 320;
    border-radius: 6px;
    overflow: hidden;
  }
  .ad-wrap {
    position: relative;
    span {
      display: inline-block;
      position: absolute;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      font-size: 10px;
      padding: 2px;
      border-radius: 5px;
      margin-bottom: -5px;
    }
  }
</style>
