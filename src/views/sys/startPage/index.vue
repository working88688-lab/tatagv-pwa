<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/views/sys/startPage/index.vue
 * @Date: 2021-10-14 21:51:54 
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-30 11:30:10
 * @Description: 
-->
<script lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { useFetchUserTravelerLogin } from '/@/apiFetchHooks/sys/account'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { StartPageEnum } from '/@/enums/pageEnum'
  import { activityStore } from '/@/store/modules/activity'
  import { adStore } from '/@/store/modules/ads'
  import { aiStore } from '/@/store/modules/ai'
  import { appStore } from '/@/store/modules/app'
  export default {
    name: StartPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { useRoute } from 'vue-router'
  import { StartAd } from '/@/components/StattAd'
  import { initWebSdkOnce, setWebSdkChannel, setWebSdkUid } from '/@/utils/websdk'
  const route = useRoute()

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.START])
  const ads = computed(() => adsManager.value.weightSortedAds)

  const timer = ref()
  const time = ref(5)

  const deviceId = computed(() => appStore.getDeviceId)

  const { data, run } = useFetchUserTravelerLogin()

  const initRegister = async () => {
    const query = route.query
    const code = (query.ch as string) || ''
    const invite = (query.p as string) || ''
    // 渠道码需要贯穿整条链路（注册/埋点），持久化便于后续 SDK init 使用
    setWebSdkChannel(code)
    const params = {
      code: `{ch:"${code}",p:"${invite}"}`,
      deviceId: deviceId.value,
    }
    await run(params)
    if (appStore.getTokenState) return
    const { token } = data.value!
    appStore.commitTokenState(token)
    appStore.commitUserInfoState(data.value!)
    setWebSdkUid(String(data.value?.userId ?? ''))
    void initWebSdkOnce({
      uid: String(data.value?.userId ?? ''),
      channel: code,
    })
    adStore.initAdInfos()
    appStore.initAppAnnouncement()
    aiStore.initAiUrl()
    activityStore.initHomePageActivity()
  }

  if (!appStore.getIsLogined || appStore.getUserInfoState.userId < 0) {
    initRegister()
  }

  const runTimer = () => {
    if (time.value <= 0) {
      clearTimeout(timer.value)
      return
    }
    time.value -= 1

    timer.value = setTimeout(() => {
      runTimer()
    }, 1000)
  }

  const click = () => {
    if (time.value) return
    appStore.updateIsViewStartPage(false)
  }
  onMounted(() => {
    setTimeout(() => {
      if (!timer.value) {
        runTimer()
      }
    }, 2000)
  })
</script>

<template>
  <article class="start">
    <StartAd />
    <button class="close" @click="click">
      <img src="/@/assets/sys/ic_cancle.png" alt="" v-if="!time" />
      <span class="timer" v-else>{{ time }}S</span>
    </button>
  </article>
</template>

<style lang="less" scoped>
  .start {
    position: relative;
    width: 100vw;
    height: 100vh;
  }

  .start {
    & > .base {
      width: 100%;
      height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    }
    .close {
      padding: 0;
      position: absolute;
      top: 2vh;
      right: 3vw;
      display: inline-block;
      background: none;
      border: none;
      outline: none;
      width: 54px;
      height: 54px;
      border-radius: 54px;
      overflow: hidden;

      img {
        width: 90%;
        height: 90%;
      }
      .timer {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1em;
        height: 1em;
        padding: 1em;
        background-color: rgba(0, 0, 0, 0.6);
        color: rgba(255, 255, 255, 0.6);
        border-radius: 100%;
      }
    }
  }
</style>
