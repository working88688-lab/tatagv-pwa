<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:37:14
 * @LastEditTime: 2023-03-09 09:25:26
 * @LastEditors: zi_qi
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/buy/index.vue
-->
<template>
  <Page :loading="false" class="view">
    <HeaderTab title="我的购买" />
    <Tabs
      class="mine-bought-tabs"
      v-model:active="modelActive"
      sticky
      swipeable
      animated
      :lazy-render="true"
      background="none"
      offset-top="12.5vw"
      shrink
    >
      <Tab title="长视频" class="tabTitle">
        <PullRefreshList :config="longVideoListConfig" :empty-is-full="false">
          <div :class="'hlist'">
            <div class="video" v-for="video in longVideoListConfig.dataList.value">
              <LongVideoCell :video="video" />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <Tab title="短视频" class="tabTitle">
        <PullRefreshList :config="shortVideoListConfig" :empty-is-full="false">
          <div :class="'vlist2'">
            <div class="video" v-for="video in shortVideoListConfig.dataList.value">
              <VerticalCell
                :video="video"
                :type="2"
                :short-videos="shortVideoListConfig.dataList.value"
              />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <Tab title="电影" class="tabTitle">
        <PullRefreshList :config="movieListConfig" :empty-is-full="false">
          <div :class="'vlist3'">
            <div class="video" v-for="video in movieListConfig.dataList.value">
              <VerticalCell :video="video" />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <Tab title="基图" class="tabTitle">
        <PullRefreshList :config="photosConfig">
          <WaterFall :photoList="photosConfig.dataList.value" />
        </PullRefreshList>
      </Tab>
    </Tabs>
  </Page>
</template>

<script lang="ts">
  import { MineBuyPageEnum } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { Tab, Tabs } from 'vant'
  import { HeaderTab } from '/@/components/HeaderTab'
  import { computed, onMounted, reactive, ref } from 'vue'
  import { appStore } from '/@/store/modules/app'
  import { userHasBoughtVideoList, boughtorLikeGayPhotosReq } from '/@/apiFetchHooks/account'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { LongVideoCell } from '/@/components/VideoCell'
  import { VerticalCell } from '/@/components/VideoCell'
  import { useStationMore } from '/@/apiFetchHooks/home'

  const modelActive = ref(0)
  export default {
    name: MineBuyPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { WaterFall } from '/@/components/WaterFall '

  const userId = computed(() => appStore.getUserInfoState.userId)
  const { ...longVideoListConfig } = userHasBoughtVideoList(1, userId.value)
  const { ...shortVideoListConfig } = userHasBoughtVideoList(2, userId.value)
  const { ...movieListConfig } = userHasBoughtVideoList(3, userId.value)
  const { ...photosConfig } = boughtorLikeGayPhotosReq(true)
  // const { ...longVideoListConfig } = useStationMore(11)
  // const { ...shortVideoListConfig } = useStationMore(11)
  // const { ...movieListConfig } = useStationMore(11)

  longVideoListConfig.run()
  shortVideoListConfig.run()
  movieListConfig.run()
  photosConfig.run()
</script>

<style lang="less" scoped>
  .hlist {
    width: 94%;
    margin: 10px auto 0;
    display: block;
  }

  .vlist2 {
    width: 372px;
    margin: 10px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }

  .vlist3 {
    width: 373px;
    margin: 10px auto 0;
    display: grid;
    grid-template-columns: repeat(3, 119px);
    grid-column-gap: 8px;
    grid-row-gap: 15px;
  }
</style>

<style lang="less">
  .mine-bought-tabs {
    .van-tabs__wrap {
      width: 94%;
      margin: 0 auto;
      background: #14151d;
      .van-tabs__nav {
        .van-tab {
          font-size: 16px;
          color: #a4a4b2;
          margin-right: 15px;
        }

        .van-tab--active {
          color: #b93fff;
          font-weight: medium;
        }

        .van-tabs__line {
          background-color: #b93fff;
        }
      }
    }
  }
</style>
