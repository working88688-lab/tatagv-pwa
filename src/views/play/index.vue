<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong/src/views/play/index.vue
 * @Date: 2021-09-20 11:47:48
 * @LastEditors: wdz
 * @LastEditTime: 2026-03-12 10:59:53
 * @Description: 播放页面
-->
<script lang="ts">
  import { computed, onBeforeUnmount, ref } from 'vue'
  import { useFetchVideoDetailById } from '/@/apiFetchHooks/video'
  import { PlayPageEnum } from '/@/enums/pageEnum'
  import { appStore } from '/@/store/modules/app'

  export default {
    name: PlayPageEnum.name,
  }
</script>
<script lang="ts" setup>
  import { Sticky } from 'vant'
  import Comment from './coms/comment.vue'
  import InfoTab from './coms/InfoTab.vue'
  import Introduction from './coms/Introduction.vue'
  import PauseAD from './coms/PauseAD.vue'
  import Tip from './coms/Tip.vue'
  import { useFetchAddStatisticsTimes } from '/@/apiFetchHooks/sys/play'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { XgPlayer } from '/@/components/XgPlayer'
  import Page from '/@/layouts/page'

  const props = defineProps<{
    id: string
  }>()
  const { run: runsb } = useFetchAddStatisticsTimes()
  appStore.fetchUserAssetsInfo()
  const timer = ref<ReturnType<typeof window.setTimeout>>()

  const isPlayEnd = ref(false)

  const { data, loading, error, run } = useFetchVideoDetailById()
  const videoId = ref(Number(props.id))
  const loadVideoInfo = () => {
    if (props.id) {
      run({
        videoId: videoId.value,
      })
    }
  }

  loadVideoInfo()

  const imageDomain = computed(() => appStore.getBaseImageDomain)

  const isViewTips = computed(() => {
    // if (!!data.value?.canWatch) return false
    if (!data.value?.canWatch && data.value?.previewUrl) {
      return true
    }
    return false
  })

  const updateWatchHistory = async (time: number) => {
    // 1:免费次数 2：vip观看 3： 钻石观看 4：试看
    await runsb({
      lookType: data.value?.videoType === 2 ? 3 : 2,
      duration: time,
      progress: time,
      videoId: data.value!.videoId,
    })

    appStore.updateUserBaseInfo()
  }

  const handleUpdateWatchHistory = (time: number) => {
    if (!data.value?.canWatch && data.value?.previewUrl) {
      return
    }
    // @ts-ignore
    appStore.cacheUserVideoHistory({ video: data.value, time })
    updateWatchHistory(time)
  }

  const handleTryWatchEnd = () => {
    isPlayEnd.value = true
  }

  const isViewTip = computed(() => {
    // if (!data.value?.canWatch && data.value?.videoType === VideoPayTypeEnum.付费视频) {
    //   isPlayEnd.value = true
    //   return true
    // }
    if (!data.value?.canWatch && !data.value?.videoUrl) return true
    if ((!data.value?.canWatch && data.value?.videoUrl) || data.value?.canWatch) {
      // 如果不能播放,并且有预览视频
      // 或者
      // 如果能播放
      return isPlayEnd.value
    }
  })

  const comTarget = computed(() => {
    return {
      targetId: data.value?.videoId,
      userId: data.value?.userId,
    }
  })

  const commeneded = () => {
    data.value!.commentNum += 1
  }

  onBeforeUnmount(() => {
    if (timer.value) {
      clearTimeout(timer.value)
    }
  })
  const showAct = ref(1)
  function changeTab(a: number) {
    showAct.value = a
  }

  function checkRecVideo(v: number) {
    if (v === videoId.value) return
    videoId.value = v
    isPlayEnd.value = false
    run({
      videoId: v,
    })
  }
  const showStopAd = ref(false)
  function handlePaused(v: boolean) {
    showStopAd.value = v
  }
</script>

<template>
  <Page :loading="loading && !data" class="play_page" :errorCode="2">
    <Sticky class="box" :key="`${data!.videoId}${data!.canWatch}`">
      <!-- <Player
        :playPath="data!.playPath"
        :videoUrl="data!.videoUrl"
        :poster="`${imageDomain}${data!.coverImg[0]}`"
        :canWatch="data!.canWatch"
        :videoType="data!.videoType"
        @updateWatchHistory="handleUpdateWatchHistory"
        @playEnded="handlePlayEnded"
        @tryWatchEnd="handleTryWatchEnd"
        :videoid="data!.videoId"
        v-if="data"
      /> -->
      <XgPlayer
        :videoUrl="data!.videoUrl"
        :videoId="data!.videoId"
        :video="data"
        :canWatch="data!.canWatch"
        @tryWatchEnd="handleTryWatchEnd"
        @updateWatchHistory="handleUpdateWatchHistory"
        @paused="handlePaused"
        :key="`${data!.videoId}${data!.canWatch}`"
        v-if="data?.videoUrl"
      />
      <div class="cover" :key="`${data!.videoId}`" v-else>
        <NoCacheImg :src="`${imageDomain}${data!.coverImg[0]}`" fit="fill" />
      </div>
      <InfoTab :info="data!" @changeTab="changeTab" />
      <Tip :info="data!" :isPlayEnd="isPlayEnd" @buyed="loadVideoInfo" v-if="isViewTip" />
      <PauseAD v-if="showStopAd" @close="showStopAd = false" />
    </Sticky>
    <div class="one" v-show="showAct === 1">
      <Introduction :info="data!" @checkRecVideo="checkRecVideo" />
    </div>
    <div class="two" v-show="showAct === 2">
      <Comment :target="{ targetId: data!.videoId }" @commeneded="commeneded" />
    </div>
  </Page>
</template>

<style scoped lang="less">
  .commNum {
    height: 58px;
    background: #f0f1f6;
    // box-shadow: 0 2px 6px 0 rgba(5, 5, 5, 0.27);
    border-radius: 18px 18px 0 0;
    line-height: 58px;
    font-family: PingFangSC-Regular;
    font-size: 20px;
    color: #333;
    padding-left: 20px;
    text-align: center;
  }
  .play_page {
    background: #14151d;
    text-align: left;
    padding-bottom: 30px;
  }
  .box {
    position: relative;
    .cover {
      width: 100%;
      height: 225px;
      & > div {
        width: 100%;
        height: 100%;
      }
    }
  }

  .aaaa {
    width: 90%;
    padding: 40px 0 40px;
    background: #ffffff;
    margin: 150px auto 0;

    h6 {
      font-size: 18px;
      margin: 20px 0;
    }

    button {
      width: 80%;
      margin: 60px auto 0;
      border: none;
      outline: none;
      background: var(--van-green);
      opacity: 0.5;
      color: #ffffff;
      padding: 8px 0;
      border-radius: 24px;
      box-shadow: 0 0 12px 2px var(--van-warning-color);
    }
  }
</style>
