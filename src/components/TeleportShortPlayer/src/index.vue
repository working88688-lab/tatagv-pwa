<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/TeleportShortPlayer/src/index.vue
 * @Date: 2023-03-22 21:04:24
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-22 21:10:23
 * @Description: 
-->

<script lang="ts">
  import { ref, watch, onMounted, onBeforeUnmount, computed, inject } from 'vue'
  import videojs, { VideoJsPlayerOptions, VideoJsPlayer } from 'video.js'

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
  }
  export default {
    name: 'TeleportShortPlayer',
  }
</script>
<script lang="ts" setup>
  const emits = defineEmits<{
    (event: 'paused'): void
    (event: 'tryWatchEnd'): void
    (event: 'updateWatchHistory'): void
    (event: 'canplaythrough'): void
  }>()

  const props = defineProps<{
    playType?: number
    isView?: boolean
    videoUrl: string
    canWatch: boolean
    isNeedPause: boolean
    muted: boolean
  }>()

  const playerref = ref()

  const currentTime = ref(0)

  const videoPlayer = ref<VideoJsPlayer>({} as VideoJsPlayer)

  const updateWatchHistoryed = ref(false)

  const tryWatchEnd = ref(false)

  const touchEventHandle = inject('HScrollTouchEventHandle', () => {}) as (value: boolean) => void

  const handlePlay = () => {}

  const handlePause = () => {
    emits('paused')
  }

  const handleCanplaythrough = () => {
    emits('canplaythrough')
  }

  const handleTimeupdate = () => {
    currentTime.value = videoPlayer.value.currentTime()
    if (!updateWatchHistoryed.value && currentTime.value > 15 && props.canWatch) {
      updateWatchHistoryed.value = true
      emits('updateWatchHistory')
    }
    if (currentTime.value > 10 && !props.canWatch && !tryWatchEnd.value) {
      videoPlayer.value.pause()
      tryWatchEnd.value = true
      emits('tryWatchEnd')
    }
  }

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

  function handleEnded() {
    if (props.canWatch) return
    tryWatchEnd.value = true
    emits('tryWatchEnd')
  }

  const createPlayer = async () => {
    if (!props.videoUrl) return
    let src = `/api/m3u8/h5/decode?path=${props.videoUrl}`
    const source = { src, type }
    videoPlayer.value = videojs(playerref.value as Element, {
      ...options,
      loop: props.canWatch,
      autoplay: props.isView,
      sources: [source],
      muted: props.muted,
    })
    setTimeout(() => {
      videoPlayer.value.on('play', handlePlay)

      videoPlayer.value.on('pause', handlePause)

      videoPlayer.value.on('canplaythrough', handleCanplaythrough)

      videoPlayer.value.on('timeupdate', handleTimeupdate)

      videoPlayer.value.on('ended', handleEnded)
    }, 0)

    setTimeout(bindTouchControlBarEvent, 600)
  }

  const playAndPause = () => {
    if (videoPlayer.value.paused() && tryWatchEnd.value && !props.canWatch) {
      return
    }
    if (videoPlayer.value.paused()) {
      videoPlayer.value.play()
    } else {
      videoPlayer.value.pause()
    }
  }

  const resetPlayer = () => {
    videoPlayer.value.currentTime(0)
    videoPlayer.value.src({
      src: `/api/m3u8/h5/decode?path=${props.videoUrl}`,
      type,
    })
    videoPlayer.value.autoplay(true)
    videoPlayer.value.load()
    videoPlayer.value.play()
    // createPlayer()
  }

  watch(
    () => props.videoUrl,
    (nv, ov) => {
      if (nv !== ov) {
        videoPlayer.value.pause()
        resetPlayer()
      }
    },
    { deep: true }
  )

  watch(() => props.playType, playAndPause, { deep: true })

  watch(
    () => props.isNeedPause,
    (v) => {
      if (v) {
        videoPlayer.value.pause()
      }
    },
    { deep: true }
  )

  watch(
    () => props.isView,
    (v) => {
      if (!videoPlayer.value) return
      if (v && videoPlayer.value.play) {
        videoPlayer.value.play()
        return
      }
      if (videoPlayer.value.pause) videoPlayer.value.pause()
    }
  )

  watch(
    () => props.muted,
    (v) => {
      if (!v) {
        videoPlayer.value.muted(v)
      }
    }
  )

  onMounted(createPlayer)

  onBeforeUnmount(() => {
    videoPlayer.value?.dispose && videoPlayer.value.dispose()
  })
</script>

<template>
  <div data-vjs-player t="pppppppbox" class="pppppppbox">
    <video
      ref="playerref"
      id="svplayer"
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
</template>

<style scoped lang="less">
  div {
    height: 100%;
  }
  .pppppppbox {
    z-index: 500;
  }
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
</style>
<style lang="less">
  div[t='pppppppbox'] {
    .vjs-control-bar {
      background: none;
      bottom: 6px;
      z-index: 902;
      opacity: 1 !important;
    }
    .vjs-remaining-time.vjs-time-control.vjs-control {
      span[aria-hidden='true'] {
        display: none;
      }
    }
    &.vjs-paused .vjs-big-play-button {
      display: block;
    }
    // &.vjs-has-started .vjs-big-play-button{

    // }
    .video-js .vjs-play-progress::before {
      top: -0.2rem !important;
    }
  }
  @supports (bottom: constant(safe-area-inset-bottom)) {
    div[t='pppppppbox'] {
      .vjs-control-bar {
        background: none;
        z-index: 902;
      }
      .vjs-remaining-time.vjs-time-control.vjs-control {
        span[aria-hidden='true'] {
          display: none;
        }
      }
    }
  }
  @supports (bottom: env(safe-area-inset-bottom)) {
    div[t='pppppppbox'] {
      .vjs-control-bar {
        background: none;
        // bottom: calc(60px + constant(safe-area-inset-bottom));
        // bottom: calc(60px + env(safe-area-inset-bottom));
        z-index: 902;
      }
      .vjs-remaining-time.vjs-time-control.vjs-control {
        span[aria-hidden='true'] {
          display: none;
        }
      }

      .vjs-loading-spinner {
        z-index: 900;
      }
    }
  }
</style>
