<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/App.vue
 * @Date: 2022-03-08 16:27:49  
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:05:51
 * @Description: 
-->
<script setup lang="ts">
  import { computed, onBeforeMount } from 'vue'
  import { activityStore } from './store/modules/activity'
  import { shortVideoStore } from './store/modules/shortVideo'
  import { Announcement } from '/@/components/Announcement'
  import { FloatingInTheLowerRightCorner } from '/@/components/FloatingInTheLowerRightCorner'
  import { GoldCoinTip } from '/@/components/GoldCoinTip'
  import { SharePop } from '/@/components/SharePop'
  import { ShortVideoSharePop } from '/@/components/ShortVideoShare'
  import { Tabbar } from '/@/components/Tabbar'
  import { VipTip } from '/@/components/VipTip'
  import { watchAdReportList } from '/@/modules/dataReport/utils'
  import { adStore } from '/@/store/modules/ads'
  import { aiStore } from '/@/store/modules/ai'
  import { appStore } from '/@/store/modules/app'
  import { filesStore } from '/@/store/modules/files'
  import StartPage from '/@/views/sys/startPage/index.vue'
  import Player1 from '/@/views/wonderful/Coms/Player1.vue'
  import { getWebSdkChannelPersisted, initWebSdkOnce, setWebSdkUid } from '/@/utils/websdk'

  const isLogined = computed(() => appStore.getIsLogined)

  const includes = computed(() => appStore.getkeepAlivePages)

  const isViewStartPage = computed(() => appStore.getIsViewStartPage)

  const teleportTo = computed(() => shortVideoStore.teleportTo)

  const teleportDisabled = computed(() => shortVideoStore.teleportDisabled)

  const telpportPlayVideo = computed(() => shortVideoStore.currentPlayVideo)

  const ads = computed(() => adStore.getAds)

  const homePageActivityIsFetched = computed(() => activityStore.getHomePageActivityIsFetched)

  const initSysData = () => {
    appStore.initAppAnnouncement()
    adStore.initAdInfos()
    appStore.fetchUserAssetsInfo()
    appStore.updateUserBaseInfo()
    appStore.initCustomerUrl()
    aiStore.initAiUrl()
    activityStore.initHomePageActivity()
  }

  onBeforeMount(() => {
    appStore.createKeepAlivePages()
    filesStore.initFileKeys()

    if (isLogined.value) {
      const uid = String(appStore.getUserInfoState?.userId ?? '')
      setWebSdkUid(uid)
      void initWebSdkOnce({
        uid,
        channel: getWebSdkChannelPersisted(),
      })
      initSysData()
    }
  })
  watchAdReportList()
</script>

<template>
  <RouterView v-slot="{ Component, route }" v-if="isLogined && !isViewStartPage">
    <KeepAlive :include="includes">
      <component :is="Component" :key="route.path" />
    </KeepAlive>
  </RouterView>
  <StartPage v-else />
  <VipTip />
  <GoldCoinTip />
  <Announcement v-if="!isViewStartPage && ads.length && homePageActivityIsFetched" />
  <Tabbar v-if="!isViewStartPage" />
  <SharePop />
  <ShortVideoSharePop />
  <teleport :to="teleportTo" :disabled="teleportDisabled">
    <Player1 v-if="telpportPlayVideo?.videoUrl" />
  </teleport>
  <FloatingInTheLowerRightCorner v-if="!isViewStartPage" />
</template>

<style lang="less">
  html,
  body {
    // min-height: 100vh;
    height: 100vh;
    background-color: #000;
    color: #000;
  }

  #app {
    // min-height: 100vh;
    height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    position: relative;
  }

  #app {
    .m-auto-10 {
      margin-left: 10px;
      margin-right: 10px;
    }

    .m-auto-12 {
      margin-left: 12px;
      margin-right: 12px;
    }

    ul.grid-2-column {
      display: grid;
      grid-template: 1fr / 1fr 1fr;
      column-gap: 8px;
      row-gap: 16px;
    }
  }

  @supports (bottom: env(safe-area-inset-bottom)) {
    html,
    body,
    #app {
      height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    }

    html,
    body {
      padding-top: env(safe-area-inset-top);
    }
  }

  .video-js button.vjs-big-play-button {
    top: 50%;
    left: 50%;
    transform: translate3d(-50%, -50%, 0);
    border: none;
  }
</style>
