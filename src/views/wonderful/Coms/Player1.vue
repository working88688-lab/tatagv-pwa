<script lang="ts">
  import { ref, watch, onMounted, onBeforeUnmount, computed, inject, unref } from 'vue'
  import videojs, { VideoJsPlayerOptions, VideoJsPlayer } from 'video.js'
  import { shortVideoStore } from '/@/store/modules/shortVideo'
  import { useRoute } from 'vue-router'
  import { ShortVideoPlayPageEnum, WonderfulPageEnum } from '/@/enums/pageEnum'
  import { appStore } from '/@/store/modules/app'

  const type = 'application/x-mpegURL'

  const options: VideoJsPlayerOptions = {
    autoplay: true,
    loop: false,
    preload: 'auto',
    techOrder: ['html5'],
    muted: false,
    html5: true,
    width: window.screen.availWidth,
    height: window.screen.availHeight,
    controls: true,
    bigPlayButton: true,
    language: 'zh-CN',
    // fluid: true,
    controlBar: {
      playToggle: false,
      currentTimeDisplay: true,
      timeDivider: true,
      durationDisplay: true,
      remainingTimeDisplay: true,
      progressControl: true,
      fullscreenToggle: false,
      pictureInPictureToggle: false,
      volumePanel: false,
    },
    // nativeControlsForTouch: true,
  }
  export default {
    name: 'Player1',
  }
</script>
<script lang="ts" setup>
  const route = useRoute()

  const videoPlayer = ref<VideoJsPlayer>({} as VideoJsPlayer)

  const playerref = ref()

  const currentTime = ref(0)

  const video = computed(() => shortVideoStore.currentPlayVideo)

  const muted = computed(() => shortVideoStore.muted)

  const tryWatched = computed(() => shortVideoStore.tryWatchEndVideoId === video.value.videoId)

  const updateWatchHistoryed = computed(() => shortVideoStore.addHistoryed)

  const needPause = computed(() => shortVideoStore.needPause)

  const canWatch = computed(() => shortVideoStore.canwatch)

  const touchEventHandle = inject('HScrollTouchEventHandle', () => {}) as (value: boolean) => void

  const handlePlay = () => {
    // console.log('play 被触发')
    if (tryWatched.value && !canWatch.value) {
      videoPlayer.value.pause()
      return
    }
  }

  const handlePause = () => {
    // console.log('paused 被触发')
  }

  const handleCanplaythrough = () => {
    // console.log('Canplaythrough')
    // if (videoPlayer.value.paused()) {
    //   videoPlayer.value.play()
    // }
  }

  const handleTimeupdate = () => {
    currentTime.value = videoPlayer.value.currentTime()
    if (!updateWatchHistoryed.value && currentTime.value > 15 && canWatch.value) {
      shortVideoStore.addWatchHistory()
      appStore.cacheUserShortVideoHistory({ video: video.value })
    }
    if (currentTime.value > 10 && !canWatch.value && !tryWatched.value) {
      videoPlayer.value.pause()
      shortVideoStore.updateTryWatchEndVideoId(video.value.videoId)
    }
  }

  function handleEnded() {}

  const touchstartEvent = () => {
    touchEventHandle(false)
  }

  const touchendEvent = () => {
    touchEventHandle(true)
  }

  const bindTouchControlBarEvent = () => {
    const bar = document.getElementsByClassName('vjs-control-bar')[0]
    // @ts-ignore
    if (touchEventHandle) {
      bar.addEventListener('touchstart', touchstartEvent, false)
      bar.addEventListener('touchend', touchendEvent, false)
    }
  }

  async function createPlayer() {
    if (!video.value.videoUrl) return
    let src = `/api/m3u8/h5/decode?path=${video.value.videoUrl}`
    const source = { src, type }
    videoPlayer.value = videojs(
      playerref.value as Element,
      {
        ...options,
        loop: canWatch.value,
        sources: [source],
        muted: muted.value,
      },
      () => {
        videoPlayer.value.on('play', handlePlay)

        videoPlayer.value.on('pause', handlePause)

        videoPlayer.value.on('canplaythrough', handleCanplaythrough)

        videoPlayer.value.on('timeupdate', handleTimeupdate)

        videoPlayer.value.on('ended', handleEnded)

        setTimeout(bindTouchControlBarEvent, 200)
      }
    )
  }

  function resetPlayer() {
    videoPlayer.value.src({
      src: `/api/m3u8/h5/decode?path=${video.value.videoUrl}`,
      type,
    })
    videoPlayer.value.play()
  }

  function clickProxy() {
    if (
      videoPlayer.value.paused &&
      videoPlayer.value.paused() &&
      tryWatched.value &&
      !canWatch.value
    ) {
      return
    }
    if (videoPlayer.value.paused()) {
      videoPlayer.value.play()
    } else {
      videoPlayer.value.pause()
    }
  }

  watch(
    () => video.value,
    (nv, ov) => {
      if (nv && ov && nv.videoId !== ov.videoId) {
        resetPlayer()
      }
    },
    { deep: true }
  )

  watch(
    () => canWatch.value,
    (can_) => {
      videoPlayer.value.loop(can_)
    }
  )

  watch(
    () => needPause.value,
    (v) => {
      if (v) {
        videoPlayer.value.pause()
      }
    }
  )

  watch(
    () => muted.value,
    (v) => {
      if (!v) {
        videoPlayer.value.muted(v)
      }
    }
  )

  watch(
    () => route.path,
    (v) => {
      // @ts-ignore
      if (![WonderfulPageEnum.path, ShortVideoPlayPageEnum.path].includes(v)) {
        // shortVideoStore.updateNeedPause(true)
        videoPlayer.value.pause()
      } else {
        // videoPlayer.value.play()
      }
    }
  )

  onMounted(createPlayer)

  onBeforeUnmount(() => {
    videoPlayer.value?.dispose && videoPlayer.value.dispose()
  })
</script>

<template>
  <section class="short-player">
    <div data-vjs-player :teleport="true" class="teleport-short-player">
      <video
        ref="playerref"
        className="video-js vjs-theme-city"
        preload="auto"
        webkit-playsinline="true"
        playsinline
        autoplay
        playsInline
        controls
      >
      </video>
    </div>
    <button class="actionproxy" @click="clickProxy"></button>
    <button class="muted" @click="shortVideoStore.changeMuted" v-if="muted"> muted </button>
  </section>
</template>

<style scoped lang="less">
  .short-player {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;

    div {
      height: 100%;
    }
    div[teleport='true'] {
      position: relative;
      width: 100%;
    }
    div.vjs-waiting {
      background-color: rgba(0, 0, 0, 0);
    }
    .teleport-short-player {
      z-index: 100;
    }
    video {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .muted {
      position: absolute;
      top: 60px;
      right: 12px;
      width: 48px;
      height: 48px;
      z-index: 1001;
      background: url('/@/assets/play/muted.png') no-repeat center center / 100% auto;
      border: none;
      outline: none;
      font-size: 0;
    }

    .actionproxy {
      display: inline-block;
      position: absolute;
      padding: 0;
      top: 0;
      right: 0;
      left: 0;
      bottom: calc(3em + 4px);
      background: none;
      border: none;
      outline: none;
      font-size: 12px;
      z-index: 200;
      line-height: 0;
      overflow: hidden;
    }
  }
</style>
<style lang="less">
  section.short-player {
    .vjs-control-bar {
      background: none;
      z-index: 902;
      opacity: 1 !important;
      padding-bottom: 4px;
    }
    .vjs-remaining-time.vjs-time-control.vjs-control {
      span[aria-hidden='true'] {
        display: none;
      }
    }
    &.vjs-paused .vjs-big-play-button {
      display: block;
    }

    .video-js .vjs-play-progress::before {
      top: -0.2rem !important;
    }
    .vjs-loading-spinner {
      z-index: 900;
    }
  }

  @supports (bottom: env(safe-area-inset-bottom)) {
    section.short-player .vjs-control-bar {
      background: none;
      z-index: 902;
    }
  }
</style>
