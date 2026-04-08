<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-09 09:22:00
 * @LastEditors: zi_qi
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/like/index.vue
-->
<template>
  <Page :loading="false">
    <HeaderTab title="我的喜欢" />
    <Tabs
      class="mine-like-tabs"
      v-model:active="modelActive"
      sticky
      swipeable
      animated
      :lazy-render="true"
      shrink
      background="none"
      offset-top="12.5vw"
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
      <Tab title="合集" class="tabTitle">
        <PullRefreshList :config="collectionListConfig" :empty-is-full="false">
          <div :class="'collectionList'">
            <div v-for="item in collectionListConfig.dataList.value">
              <CollectionCell :item="item" />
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
  import { MineLikePageEnum } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { Tab, Tabs } from 'vant'
  import { HeaderTab } from '/@/components/HeaderTab'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { LongVideoCell } from '/@/components/VideoCell'
  import { VerticalCell } from '/@/components/VideoCell'
  import { CollectionCell } from '/@/components/CollectionCell'
  import { WaterFall } from '/@/components/WaterFall '
  import { useStationMore } from '/@/apiFetchHooks/home'

  const modelActive = ref(0)
  export default {
    name: MineLikePageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'
  import { boughtorLikeGayPhotosReq, userFavorites } from '/@/apiFetchHooks/account/index'
  import { likecollectionListReq } from '/@/apiFetchHooks/account/index'
  const { ...longVideoListConfig } = userFavorites(1)
  const { ...shortVideoListConfig } = userFavorites(2)
  const { ...movieListConfig } = userFavorites(3)
  // const { ...longVideoListConfig } = useStationMore(11)
  // const { ...shortVideoListConfig } = useStationMore(11)
  // const { ...movieListConfig } = useStationMore(11)
  const { ...collectionListConfig } = likecollectionListReq()
  const { ...photosConfig } = boughtorLikeGayPhotosReq()

  longVideoListConfig.run()
  shortVideoListConfig.run()
  movieListConfig.run()
  collectionListConfig.run()
  photosConfig.run()

  onMounted(() => {})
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

  .collectionList {
    width: 94%;
    margin: 10px auto 0;
    display: block;
  }
</style>

<style lang="less">
  .mine-like-tabs {
    margin-top: 10px;

    .van-tabs__wrap {
      width: 100%;
      margin: 0 auto;
      position: relative;
      background: #14151d;
      &::after {
        content: '';
        width: 100%;
        height: 1px;
        background: #292a31;
        position: absolute;
        left: 0;
        bottom: 0;
      }

      .van-tabs__nav {
        width: 94%;
        margin: 0 auto;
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
