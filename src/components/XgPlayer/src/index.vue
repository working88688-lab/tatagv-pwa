<!--
 * @Author: zi_qi
 * @Date: 2023-12-20 19:02:36
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-22 19:22:53
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'XgPlayer',
  }
</script>
<script lang="ts" setup>
  import { Icon, Toast } from 'vant'
  import 'xgplayer'
  import Player, { Events } from 'xgplayer'
  import HlsPlayer from 'xgplayer-hls.js'
  import 'xgplayer/dist/index.min.css'

  import { computed, onBeforeUnmount, onMounted, onUnmounted, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { VideoType } from '/@/models/video'
  import { dataReporter } from '/@/modules/dataReport'
  const emits = defineEmits<{
    (event: 'tryWatchEnd'): void
    (event: 'updateWatchHistory', time: number): void
    (event: 'paused', v: boolean): void
  }>()
  const props = defineProps<{
    videoUrl: string
    canWatch: boolean
    videoId: number
    video: VideoType
  }>()
  const playerref = ref()
  const currentTime = ref(0)

  const isSafari = computed(
    () => /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent)
  )
  const safariPlayer = ref()
  function isAppleDevice() {
    const ua = navigator.userAgent.toLowerCase()
    return /iphone|ipad|phone|Mac/i.test(ua)
  }
  function handleEvent() {
    playerref.value.on(Events.ERROR, (error: any) => {
      console.log(error)
      if (error.errorType === 'media' || error.errorType === 'format') {
        // playerref.value.reload()
        console.log(error)
      } else {
        Toast(error.message)
      }
    })
    playerref.value.on(Events.TIME_UPDATE, (v: any) => {
      currentTime.value = v.currentTime
      if (v.currentTime > 15 && !props.canWatch) {
        playerref.value.pause()
        emits('tryWatchEnd')
      }
    })

    playerref.value.on(Events.PAUSE, () => {
      dataReporter.videoEvent({
        video_behavior_key: 'pause',
        video: props.video,
        play_duration: currentTime.value,
      })
      if (playerref.value.ended) {
        emits('paused', false)
      } else {
        emits('paused', true)
      }
    })

    playerref.value.on(Events.PLAY, () => {
      dataReporter.videoEvent({
        video_behavior_key: 'play',
        video: props.video,
        play_duration: currentTime.value,
      })
    })

    playerref.value.on(Events.ENDED, () => {
      dataReporter.videoEvent({
        video_behavior_key: 'ended',
        video: props.video,
        play_duration: currentTime.value,
      })
      if (!props.canWatch) {
        emits('tryWatchEnd')
        emits('paused', false)
      }
    })
  }
  const showSpeed = ref(false)
  const speeds = [0.5, 1, 1.5, 2]
  const speed = ref(1)
  function setspeed() {
    const a = document.querySelector('.xg-right-grid')
    if (a) {
      const dom = document.createElement('span')
      dom.className = 'speedDom'
      dom.innerHTML = '1X'
      a.appendChild(dom)
      dom.onclick = () => {
        showSpeed.value = !showSpeed.value
      }
    }
  }
  function handleclose() {
    showSpeed.value = false
  }
  function handleSpeed(v: number) {
    playerref.value.playbackRate = v
    speed.value = v
    showSpeed.value = false
    let child: any = document.querySelector('.speedDom')
    child.innerHTML = `${v}X`
  }
  const path = computed(() => `/api/m3u8/h5/decode?path=${props.videoUrl}`)
  function initPlayer() {
    playerref.value = new Player({
      plugins: [HlsPlayer],
      id: `video${props.videoId}`,
      url: path.value,
      fluid: true,
      loop: false,
      autoplay: true,
      autoplayMuted: false,
      playsinline: isAppleDevice(),
      // fitVideoSize: 'fixWidth',
      rotateFullscreen: true,
      controls: {
        autoHide: true,
        module: 'bottom',
      },
      playbackRate: [0.5, 1, 1.5, 2],
      play: true,
      playbackrate: {
        hidePortrait: true,
      },
      fullscreen: true,
      enableVideoDbltouch: false,
    })
    handleEvent()
    setspeed()
  }
  const router = useRouter()
  function handleBack() {
    router.back()
  }
  function handleListenerPlayer() {
    safariPlayer.value.addEventListener('timeupdate', () => {
      currentTime.value = safariPlayer.value.currentTime
      if (safariPlayer.value.currentTime > 15 && !props.canWatch) {
        safariPlayer.value.pause()
        emits('tryWatchEnd')
      }
    })
    safariPlayer.value.addEventListener('ended', () => {
      dataReporter.videoEvent({
        video_behavior_key: 'ended',
        video: props.video,
        play_duration: currentTime.value,
      })
      if (!props.canWatch) {
        emits('tryWatchEnd')
        emits('paused', false)
      }
    })
    safariPlayer.value.addEventListener('pause', () => {
      dataReporter.videoEvent({
        video_behavior_key: 'pause',
        video: props.video,
        play_duration: currentTime.value,
      })
      emits('paused', true)
    })
    safariPlayer.value.addEventListener('play', () => {
      dataReporter.videoEvent({
        video_behavior_key: 'play',
        video: props.video,
        play_duration: currentTime.value,
      })
    })
  }
  onUnmounted(() => {
    if (playerref.value) {
      playerref.value.off(Events.TIME_UPDATE)
      playerref.value.off(Events.ERROR)
      playerref.value.destroy()
      if (currentTime.value > 15 && props.canWatch) {
        emits('updateWatchHistory', currentTime.value)
      }
    }
  })
  onBeforeUnmount(() => {
    if (safariPlayer.value) {
      safariPlayer.value.pause()
      safariPlayer.value.removeAttribute('src')
      safariPlayer.value.load()
      safariPlayer.value = null
      if (currentTime.value > 15 && props.canWatch) {
        emits('updateWatchHistory', currentTime.value)
      }
    }
  })
  onMounted(() => {
    if (isSafari.value) {
      handleListenerPlayer()
      return
    }
    initPlayer()
  })
</script>

<template>
  <div class="pppp1">
    <video
      class="safarivideo"
      :src="path"
      ref="safariPlayer"
      controls
      playsinline
      v-if="isSafari"
    ></video>
    <div
      :id="`video${videoId}`"
      v-if="!isSafari"
      class="xgplayer xgplayer-inactive xgplayer-mobile spxxxxxgplayer"
    >
    </div>
    <div class="back" v-if="!isSafari" @click="handleBack">
      <Icon name="arrow-left" />
    </div>
    <div class="speeds" @click="handleclose" v-if="showSpeed && !isSafari">
      <div
        class="speed"
        :class="{ active: s === speed }"
        @click.stop="handleSpeed(s)"
        v-for="s in speeds"
        >{{ s }}X</div
      >
    </div>
  </div>
</template>

<style lang="less">
  .pppp1 {
    width: 100%;
    position: relative;
    z-index: 500;
    height: calc(100% - 48px) !important;

    object-fit: contain;
    .safarivideo {
      width: 100%;
      height: 100% !important;
      aspect-ratio: 1.77;
      // object-fit: contain;
      background: #000;
    }
    .back {
      font-size: 24px;
      position: absolute;
      left: 10px;
      top: 10px;
      height: max-content;
      z-index: 999;
      color: #fff;
    }
    .speeds {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      position: absolute;
      right: 0;
      top: 0;
      z-index: 999;
      background-color: rgba(0, 0, 0, 0.7);
      .speed {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 2px;
        width: 35px;
        text-align: center;
        height: 35px;
        line-height: 35px;
        margin-right: 15px;
        font-family: PingFangSC;
        font-size: 15px;
        font-weight: 600;
        color: #fff;
      }
      .active {
        border-bottom: 2px solid #fff;
      }
    }
    .spxxxxxgplayer {
      .xgplayer-controls {
        .xg-inner-controls {
          .xg-right-grid {
            .xgplayer-volume {
              display: none;
            }
            .xgplayer-playbackrate {
              display: none;
            }
          }
          .xg-center-grid {
            .xgplayer-progress-outer {
              background: rgba(255, 255, 255, 0.6);
              .xgplayer-progress-played {
                background: #ffc59c;
              }
            }
          }
        }
      }
    }
  }

  .speedDom {
    height: 19px;
    padding: 0 2px;
    line-height: 19px;
    text-align: center;
    display: block;
    border: 1px solid #fff;
    font-size: 12px;
    font-weight: 600;
    margin-top: 11px;
    box-sizing: border-box;
    margin-right: 5px;
    color: #fff;
  }
</style>
