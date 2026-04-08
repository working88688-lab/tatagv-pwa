<script lang="ts">
  import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
  import videojs, { VideoJsPlayerOptions, VideoJsPlayer } from 'video.js'
  import { appStore } from '/@/store/modules/app'
  import md5 from 'crypto-js/md5'
  import { VideoCanwatchType } from '/@/models/video/play'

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
    loop: false,
    preload: 'auto',
    techOrder: ['html5'],
    muted: true,
    fluid: true,
    html5,
    controls: true,
    width: window.screen.width,
    height: window.screen.width,
    bigPlayButton: true,
    language: 'zh-CN',
    controlBar: {
      playToggle: true,
      currentTimeDisplay: true,
      timeDivider: true,
      durationDisplay: true,
      remainingTimeDisplay: true,
      progressControl: true,
      fullscreenToggle: true,
      pictureInPictureToggle: false,
      volumePanel: {
        inline: false,
      },
    },
  }
  export default {
    name: 'FullPlayer',
  }
</script>
<script lang="ts" setup>
  const emits = defineEmits<{
    (event: 'exitFullscreen'): void
  }>()
  const props = defineProps<{
    video: VideoCanwatchType
  }>()

  const token = computed(() => appStore.getTokenState)

  const videoPlayer = ref<VideoJsPlayer>({} as VideoJsPlayer)

  const playerref = ref()

  const handlePlay = () => {
    console.log('play 被触发')
  }
  const handleEvent = () => {
    videoPlayer.value.on('play', handlePlay)
  }
  const createPlayer = async () => {
    let src = `/api/m3u8/h5/decode?path=${props.video.videoUrl}`
    const source = { src, type }
    const autoplay = true
    const o = {
      ...options,
      autoplay,
      preload: autoplay ? 'auto' : 'none',
      sources: [source],
    }

    videoPlayer.value = videojs(playerref.value as Element, o)
    playerref.value.webkitRequestFullScreen()
    setTimeout(() => {
      handleEvent()
    }, 0)
  }
  watch(
    () => props.video,
    () => {
      createPlayer()
    },
    {
      deep: true,
    }
  )
  onMounted(() => {
    createPlayer()
  })
  onBeforeUnmount(() => {
    if (videoPlayer.value?.dispose) {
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
      controls
    >
    </video>
  </div>
</template>

<style scoped lang="less">
  div {
    position: relative;
    z-index: 500;
    height: 100%;

    video {
      width: 100%;
      height: 100%;
      // object-fit: contain;
      border-radius: 6px;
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
