<script>
  export default {
    name: AdAppsPageEnum.name,
  }
</script>

<script setup>
  import { Tab, Tabs } from 'vant'
  import { computed, onMounted } from 'vue'
  import { List } from '/@/components/DynamicApplicationIconAds'
  import MarqueeTextAd from '/@/components/MarqueeTextAd/src/index.vue'
  import { AdAppsPageEnum } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { adStore } from '/@/store/modules/ads'
  import Banner from '/@/views/home/components/Banner.vue'
  import Search from '/@/views/home/components/Search.vue'

  const adStations = computed(() => adStore.getDynamicAdStations)

  onMounted(() => {
    adStore.fetchAdStations(adStore.getAdvertiseTypes.dynamic)
  })
</script>

<template>
  <Page :loading="false" class="ad-apps">
    <Search />

    <Tabs
      v-model:active="modelActive"
      @change="handleChange"
      offsetTop="12.5vw"
      sticky
      :swipeable="swipeable"
      animated
    >
      <Tab v-for="(item, index) in adStations" :title="item.stationName" :key="index">
        <Banner />
        <MarqueeTextAd />
        <List :station-id="item.stationId" />
        <!-- <Component
          v-if="checkIsRender(idx + 1)" 
          :is="initClassifyTem(tab.type)"
          :classifyId="tab.classifyId"
          :type="tab.type"
        /> -->
      </Tab>
    </Tabs>
  </Page>
</template>

<style lang="less">
  .ad-apps {
    .van-tabs {
      .van-tabs__wrap {
        position: relative;
        background: #262626;
        .van-tabs__nav {
          background: #262626;
          .van-tab {
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #ffffff;
            letter-spacing: 0.8px;
          }
          .van-tab--active {
            font-family: PingFangSC-Semibold;
            font-size: 16px;
            color: #f0d94c;
            letter-spacing: 0.8px;
          }
          .van-tabs__line {
            display: none;
          }
        }
      }
    }
  }
</style>
