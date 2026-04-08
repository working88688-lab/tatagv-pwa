<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:37:14
 * @LastEditTime: 2023-03-09 09:26:30
 * @LastEditors: zi_qi
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/watchhistory/index.vue
-->
<template>
  <Page :loading="false">
    <HeaderTab title="观影记录" />
    <Tabs
      class="mine-watchHistory-tabs"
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
        <div :class="'hlist'" v-if="longVideoList.length > 0">
          <div class="video" v-for="video in longVideoList">
            <LongVideoCell :video="video.video" />
          </div>
        </div>
        <Empty :is-full="true" v-else />
      </Tab>
      <Tab title="短视频" class="tabTitle">
        <div :class="'vlist2'" v-if="shortVideoList.length > 0">
          <div class="video" v-for="video in shortVideoList">
            <VerticalCell :video="video.video" :type="2" :short-videos="shorts()" />
          </div>
        </div>
        <Empty :is-full="true" v-else />
      </Tab>
      <Tab title="电影" class="tabTitle">
        <div :class="'vlist3'" v-if="movieVideoList.length > 0">
          <div class="video" v-for="video in movieVideoList">
            <VerticalCell :video="video.video" />
          </div>
        </div>
        <Empty :is-full="true" v-else />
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
  import { LongVideoCell } from '/@/components/VideoCell'
  import { VerticalCell } from '/@/components/VideoCell'
  import { Empty } from '/@/components/System'

  const modelActive = ref(0)
  const longVideoList = computed(() =>
    appStore.getUserVideoHistory.filter((v) => v.video.videoMark === 1)
  )
  const shortVideoList = computed(() => appStore.getUserShortVideoHistory)
  const movieVideoList = computed(() =>
    appStore.getUserVideoHistory.filter((v) => v.video.videoMark === 3)
  )

  export default {
    name: MineBuyPageEnum.name,
  }
</script>

<script lang="ts" setup>
  onMounted(() => {})

  function shorts() {
    return shortVideoList.value.map((item) => item.video)
  }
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
  .mine-watchHistory-tabs {
    margin-top: 10px;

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
