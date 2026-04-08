<!--
 * @Author: zi_qi
 * @Date: 2023-03-01 11:22:24
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-14 09:12:19
 * @Description: 
-->
<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/views/home/index.vue
 * @Date: 2021-09-03 17:30:38 
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 10:14:22
 * @Description: 首页
-->

<script lang="ts">
  import { HomePageEnum } from '/@/enums/pageEnum'
  import { useFetchHomeClassify } from '/@/apiFetchHooks/home'
  import { onMounted, watch } from 'vue'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'
  import { homePageStore } from '/@/store/modules/home'
  export default {
    name: HomePageEnum.name,
  }
</script>

<script setup lang="ts">
  import Page from '/@/layouts/page'
  import { Tab, Tabs } from 'vant'
  import Search from './components/Search.vue'
  import Banner from './components/Banner.vue'
  import TypeList from './components/TypeList.vue'
  import TypeFeatured from './components/TypeFeatured.vue'
  import AttenVideos from './components/AttenVideos.vue'
  const { data, run } = useFetchHomeClassify()
  const { modelActive, swipeable, checkIsRender } = useVanTabsProps(1)

  function initClassifyTem(type: number) {
    if (type === 1) return TypeFeatured
    return TypeList
  }
  function handleChange(v: number) {
    if (v === 0) {
      homePageStore.commitclassifyId(0)
      return
    }
    if (data.value && data.value.length) {
      homePageStore.commitclassifyId(data.value[v - 1].classifyId)
    }
  }
  onMounted(() => {
    run()
  })
  watch(
    () => data.value,
    (v) => {
      if (v && v.length) {
        homePageStore.commitclassifyId(v[0].classifyId)
      }
    }
  )
</script>
<template>
  <Page :loading="false" class="homepage">
    <Search />
    <div class="home_tab" v-if="data?.length">
      <Tabs
        v-model:active="modelActive"
        @change="handleChange"
        offsetTop="12.5vw"
        sticky
        :swipeable="swipeable"
        animated
      >
        <Tab title="关注">
          <Banner />
          <AttenVideos v-if="checkIsRender(0)" />
        </Tab>
        <Tab v-for="(tab, idx) in data" :title="tab.classifyTitle">
          <Banner />
          <Component
            v-if="checkIsRender(idx + 1)"
            :is="initClassifyTem(tab.type)"
            :classifyId="tab.classifyId"
            :type="tab.type"
          />
        </Tab>
      </Tabs>
    </div>
  </Page>
</template>

<style lang="less" scoped>
  .homepage {
    padding-bottom: 60px;
  }
</style>

<style lang="less">
  .homepage {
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
