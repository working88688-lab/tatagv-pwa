<script lang="ts">
  import { ref, onMounted, onBeforeUnmount, computed, watch, onUnmounted } from 'vue'
  import videojs, { VideoJsPlayerOptions, VideoJsPlayer } from 'video.js'
  import { appStore } from '/@/store/modules/app'
  import md5 from 'crypto-js/md5'

  const userAgent = navigator.userAgent
  const isSafari = /Safari/.test(userAgent) && !/Chrome/.test(userAgent)

  const type = 'application/x-mpegURL'

  const domains = ['http://domain/enc.key', 'https://domain/enc.key']

  const IS_SAFARI = videojs.browser.IS_SAFARI

  const html5 = !isSafari || {
    vhs: {
      overrideNative: IS_SAFARI,
    },
    nativeAudioTracks: !IS_SAFARI,
    nativeVideoTracks: !IS_SAFARI,
  }

  const options: VideoJsPlayerOptions = {
    autoplay: true,
    loop: true,
    preload: 'auto',
    techOrder: ['html5'],
    muted: true,
    fluid: true,
    html5,
    controls: false,
    width: window.screen.width,
    height: window.screen.width,
    bigPlayButton: true,
    language: 'zh-CN',
  }
  export default {
    name: 'Player',
  }
</script>
<script lang="ts" setup>
  const emits = defineEmits<{
    (event: 'playEnded'): void
    (event: 'paused'): void
    (event: 'tryWatchEnd'): void
    (event: 'updateWatchHistory', time: number): void
  }>()
  const props = defineProps<{
    videoUrl: string
    muted: boolean
    playPath: string
  }>()

  const token = computed(() => appStore.getTokenState)

  const videoPlayer = ref<VideoJsPlayer>({} as VideoJsPlayer)
  const currentTime = ref(0)
  const playerref = ref()

  const handlePlay = () => {
    console.log('play 被触发')
  }

  const handleTimeupdate = () => {
    currentTime.value = videoPlayer.value.currentTime()
  }
  const handleEvent = () => {
    videoPlayer.value.on('play', handlePlay)
    videoPlayer.value.on('timeupdate', handleTimeupdate)
  }
  const createPlayer = async () => {
    let src = `/api/m3u8/h5/decode?path=${props.videoUrl}`
    const source = { src, type }
    const autoplay = true
    const o = {
      ...options,
      autoplay,
      preload: autoplay ? 'auto' : 'none',
      sources: [source],
    }
    videoPlayer.value = videojs(playerref.value as Element, o)
    setTimeout(() => {
      handleEvent()
    }, 0)
  }
  watch(
    () => props.videoUrl,
    () => {
      createPlayer()
    },
    {
      deep: true,
    }
  )
  watch(
    () => props.muted,
    (v) => {
      playerref.value.muted = v
    }
  )
  onMounted(() => {
    createPlayer()
  })
  onBeforeUnmount(() => {
    if (videoPlayer.value) {
      videoPlayer.value?.dispose()
    }
  })
</script>

<template>
  <div data-vjs-player t="ppppppbox">
    <video
      ref="playerref"
      id="player"
      className="video-js vjs-theme-city vjs-16-9"
      preload="auto"
      webkit-playsinline="true"
      playsInline
    >
    </video>
  </div>
</template>

<style scoped lang="less">
  div {
    video {
      width: 100%;
      height: 100%;
      // object-fit: contain;
      overflow: hidden;
    }
  }
</style>

<style lang="less">
  div[t='ppppppbox'] {
    .vjs-remaining-time.vjs-time-control.vjs-control {
      span[aria-hidden='true'] {
        display: none;
      }
    }
  }

  .video-js .vjs-big-play-button {
    border: none;
    width: 50px;
    height: 50px;
    border-radius: 25px;
    display: grid;
    align-items: center;
    justify-content: center;
    display: none;

    & .vjs-icon-placeholder:before {
      top: 3.5px !important;
    }
  }

  .vjs-has-started .vjs-big-play-button {
    display: none !important;
  }
  .video-js .vjs-poster {
    background-size: 100% 100%;
  }
  .vjs-loading-spinner {
    /* 加载圆圈 */
    font-size: 2.5em;
    width: 2em;
    height: 2em;
    border-radius: 1em;
    margin-top: -1em;
    margin-left: -1.5em;
  }
</style>
