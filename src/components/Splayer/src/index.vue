<!--
 * @Author: zi_qi
 * @Date: 2023-09-27 14:05:57
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-07-12 09:45:51
 * @Description: 
-->
<script lang="ts">
  import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

  import 'xgplayer'
  import Player, { Events } from 'xgplayer'
  // @ts-ignore
  import HlsPlayer from 'xgplayer-hls.js'
  import 'xgplayer/dist/index.min.css'
  import { ShareAndSpreadPageEnum, UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'
  import { dataReporter } from '/@/modules/dataReport'
  import { appStore } from '/@/store/modules/app'

  export default {
    name: 'Splayer',
  }
</script>
<script lang="ts" setup>
  import { Toast } from 'vant'
  import { useCehckVideoCanPlay, useFetchAddStatisticsTimes } from '/@/apiFetchHooks/sys/play'

  import { VideoType } from '/@/models/video'

  import { useRoute, useRouter } from 'vue-router'
  import { homePageStore } from '/@/store/modules/home'
  import VideoItem from '/@/views/wonderful/Coms/VideoItem.vue'
  const { data, run } = useCehckVideoCanPlay()
  const activityVideo = computed(() => homePageStore.getActiveVideo)
  const props = defineProps<{
    videoId: number
    current: boolean
    video: VideoType
  }>()
  const { run: runsb } = useFetchAddStatisticsTimes()
  const emits = defineEmits<{
    (
      event: 'viewPopup',

      v: { name: 'vip' | 'gold' | 'comments' | 'choiceList'; video: VideoType }
    ): void
    (event: 'clearChoiceVideo'): void
    (event: 'handleChangeVideo', videoId: number): void
  }>()
  const playerref = ref()
  const currentTime = ref(0)
  function isAppleDevice() {
    const ua = navigator.userAgent.toLowerCase()
    return /iphone|ipad|phone|Mac/i.test(ua)
  }

  function handleTouchend() {
    if (!props.current) return
    if (playerref.value.paused) {
      playerref.value.play()
      playerref.value.muted = false
    } else {
      playerref.value.pause()
    }
  }

  const canWatch = ref(false)
  const show = ref(false)
  function handleEvent() {
    playerref.value.on('touchend', handleTouchend)

    playerref.value.on(Events.TIME_UPDATE, () => {
      showspeed.value = false
      currentTime.value = playerref.value.currentTime
      if (currentTime.value > 30 && props.current && !canWatch.value) {
        show.value = true
        playerref.value.pause()
      }
    })
    playerref.value.on(Events.ENDED, () => {
      if (props.current && !canWatch.value) {
        show.value = true
        playerref.value.pause()
      }
      dataReporter.videoEvent({
        video_behavior_key: 'ended',
        video: props.video,
        play_duration: currentTime.value,
      })
    })
    playerref.value.on(Events.PLAY, () => {
      if (props.current) {
        playerref.value.play()
      } else {
        playerref.value.pause()
      }
      dataReporter.videoEvent({
        video_behavior_key: 'play',
        video: props.video,
        play_duration: currentTime.value,
      })
    })
    playerref.value.on(Events.PAUSE, () => {
      showspeed.value = true
      dataReporter.videoEvent({
        video_behavior_key: 'pause',
        video: props.video,
        play_duration: currentTime.value,
      })
    })
    // playerref.value.on(Events.ERROR, (error: any) => {
    //   if (error && error.message) {
    //     if (currentTime.value) {
    //       playerref.value.seek(currentTime.value)
    //     } else {
    //       playerref.value.reload()
    //     }
    //   }
    // })
  }

  function initPlayer(v: string) {
    playerref.value = new Player({
      plugins: [HlsPlayer],
      id: `video${props.videoId}`,
      url: v,
      fluid: true,
      loop: true,
      autoplay: true,
      autoplayMuted: true,
      playsinline: isAppleDevice(),
      fitVideoSize: 'fixWidth',
      // rotate: true,
      rotateFullscreen: true,
      controls: {
        autoHide: false,
        module: 'bottom',
      },
      play: false,
      playbackrate: {
        hidePortrait: true,
      },
      fullscreen: true,
      enableVideoDbltouch: false,
    })
    handleEvent()
  }
  async function checkVideoCanwatch(v: number) {
    try {
      const result = await run(v)
      if (result) {
        canWatch.value = result.canWatch
        const path = `/api/m3u8/h5/decode?path=${result.videoUrl}`
        initPlayer(path)
      }
    } catch (error) {}
  }

  onMounted(() => {
    checkVideoCanwatch(props.videoId)
  })

  const timer = ref()
  function handleStart() {
    setTimeout(() => {
      if (props.current) {
        playerref.value.muted = false
      }
    }, 500)
  }

  onUnmounted(() => {
    if (playerref.value) {
      uploadWatchHisroty()
      playerref.value.off(Events.TIME_UPDATE)
      playerref.value.off(Events.ERROR)
      playerref.value.destroy()
      document.removeEventListener('touchstart', handleStart, false)
    }
  })

  async function uploadWatchHisroty() {
    // 1:免费次数 2：vip观看 3： 钻石观看 4：试看
    if (currentTime.value > 5 && canWatch.value) {
      await runsb({
        lookType: props.video.videoType,
        duration: currentTime.value,
        progress: currentTime.value,
        videoId: props.videoId,
      })
    }
  }
  watch(
    () => activityVideo.value,
    (v) => {
      emits('handleChangeVideo', v)
      if (v && props.current) {
        checkVideoCanwatch(v)
      }
    }
  )
  watch(
    [() => props.current, () => playerref.value],
    (v) => {
      if (!v[1]) return
      if (v[0]) {
        playerref.value.play()
      } else {
        playerref.value.pause()
        show.value = false
      }
    },
    {
      immediate: true,
    }
  )

  const route = useRoute()
  watch(
    () => route.name,
    (v) => {
      if (v !== 'Wonderful' && v !== 'ShortVideoPlay') {
        playerref.value.pause()
      }
    },
    {
      immediate: true,
    }
  )
  onMounted(() => {
    document.addEventListener('touchstart', handleStart, false)
  })

  /******************* */
  const showspeed = ref(false)
  const speed = ref(1.0)
  const speeds = [0.5, 1.0, 1.5, 2.0]
  function handleSpeed(v: number) {
    speed.value = v
    playerref.value.playbackRate = v
    showspeed.value = false
    playerref.value.play()
  }
  const full = computed(() => props.video.width / props.video.height > 1.7)
  function handleFull() {
    playerref.value.getFullscreen()
  }
  const router = useRouter()
  async function buyAction() {
    if (appStore.getUserAssets.gold < props.video.price) {
      Toast.fail({
        message: '余额不足,请充值',
      })
      router.push(UserWalletPageEnum.path)
      return
    }
    await appStore.fetchTranBuyVideo({
      videoId: props.video.videoId,
    })
    show.value = false
    homePageStore.commitAcitveVideo(props.video.videoId)
  }
  function handleOpen() {
    router.push({
      path: VipCenterPageEnum.path,
    })
  }
  function handleShare() {
    router.push({
      path: ShareAndSpreadPageEnum.path,
    })
  }
</script>

<template>
  <div class="pppp">
    <div
      :id="`video${videoId}`"
      @touchend.prevent="handleTouchend"
      class="xgplayer xgplayer-inactive xgplayer-mobile short_player"
    >
    </div>
    <!-- <div class="full" v-if="full" @click="handleFull">
      <img src="/@/assets/discover/p_full.png" alt="" />
    </div> -->
    <div class="vvvv">
      <VideoItem :video="video" :canWatch="canWatch" />
    </div>
    <dir class="qx1" v-if="show">
      <div class="info">试看已结束</div>
      <div class="info">{{
        video.videoType === 2
          ? '该视频为用户上传的金币视频，购买后永久观看'
          : '开通会员观看完整版，邀请好友得会员'
      }}</div>
      <div class="btn" v-if="video.videoType === 2" @click.stop="buyAction"
        >{{ video.price }}金币购买</div
      >
      <div class="btns" v-if="video.videoType === 1">
        <div class="btn yq" @click="handleShare">邀请好友</div>
        <div class="btn hy" @click="handleOpen">开通会员</div>
      </div>
    </dir>
  </div>
</template>
<style lang="less" scoped>
  .qx1 {
    width: 400px;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    position: absolute;
    left: 0;
    padding: 0;
    top: 0;
    z-index: 999;
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    .info {
      font-weight: 700px;
      font-size: 18px;
      margin-bottom: 10px;
    }
    .btn {
      background: yellow;
      padding: 5px 10px;
      color: #000;
      border-radius: 20px;
      font-weight: 600;
    }
    .btns {
      display: flex;
      align-items: center;
      .btn {
        margin: 0 20px;
      }
      .hy {
        color: #fff;
        background: rgb(224, 3, 235);
      }
    }
  }
</style>
<style lang="less">
  .pppp {
    width: 100%;
    height: 100%;
    position: relative;
    .vvvv {
      width: 100%;
      position: absolute;
      left: 0;
      bottom: 30px;
      height: 320px;
    }
    .full {
      width: 97px;
      height: 33px;
      position: absolute;
      z-index: 9999;
      left: 50%;
      top: 71%;
      transform: translate(-50%, -71%);
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .short_player {
    padding-top: 0 !important;
    height: 100% !important;
    .xgplayer-controls {
      height: max-content;
      .xg-inner-controls {
        width: 100% !important;
        height: max-content;
        // bottom: 10px !important;
        .xg-left-grid,
        .xg-right-grid {
          display: none !important;
        }
        .xg-center-grid {
          width: 100%;
          padding: 0 2%;
          height: 20px;
          // .xg-time-left,
          // .xg-time-right {
          //   // display: none !important;
          // }
          padding-bottom: 40px;
          .xg-time-left {
            display: none !important;
          }
          .xgplayer-progress {
            // display: none;
            // position: absolute;
            // left: 0;
            // bottom: 10px !important;
            .xgplayer-progress-outer {
              .xgplayer-progress-btn {
                display: none;
              }
              .xgplayer-progress-played {
                background: #fff;
              }
            }
          }
        }
      }
      .xg-pos {
        left: 0;
      }
    }
  }
  .xgplayer-pause {
    &::after {
      content: '';
      width: 48px;
      height: 48px;
      background: url('/@/assets/wonderful/ic_pause.png') no-repeat;
      background-size: 100% auto;
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -70%);
    }
  }
</style>
