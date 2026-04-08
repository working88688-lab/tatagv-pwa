<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/Player/src/index.vue
 * @Date: 2021-09-20 12:18:19  
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-10-26 16:17:20
 * @Description: 
-->
<script lang="ts">
  import { ref, onMounted, onBeforeUnmount, computed, watch, onUnmounted, defineExpose } from 'vue'
  import videojs, { VideoJsPlayerOptions, VideoJsPlayer } from 'video.js'

  import { appStore } from '/@/store/modules/app'
  import logo from '/@/assets1/images/base_ic_default_video.png'
  import md5 from 'crypto-js/md5'
  import { getFileMD5Path } from '/@/utils'
  import { filesStore } from '/@/store/modules/files'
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
    muted: false,
    fluid: true,
    html5,
    width: window.screen.width,
    height: window.screen.width,
    controls: true,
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
      // children: [
      //   'playToggle',
      //   'currentTimeDisplay',
      //   'timeDivider',
      //   'durationDisplay',
      //   'remainingTimeDisplay',
      //   'progressControl',
      //   {
      //     name: 'volumePanel', // 音量控制
      //     // @ts-ignore
      //     inline: false, // 不使用水平方式
      //   },
      //   'fullscreenToggle',
      // ],
    },
  }
  export default {
    name: 'Player',
  }
</script>
<script lang="ts" setup>
  import { useRoute, useRouter } from 'vue-router'
  import { VideoPayTypeEnum } from '/@/enums/videoEnum'

  const emits = defineEmits<{
    (event: 'playEnded'): void
    (event: 'paused'): void
    (event: 'tryWatchEnd'): void
    (event: 'updateWatchHistory', time: number): void
  }>()

  const props = withDefaults(
    defineProps<{
      playPath: string
      videoUrl: string
      poster: string
      canWatch: boolean
      videoType: VideoPayTypeEnum.普通视频 | VideoPayTypeEnum.付费视频 | VideoPayTypeEnum.VIP视频
      controls?: boolean
      seekToStartPlayingTime?: number
      muted?: boolean
      isCustomTopNavBackEvent?: boolean
    }>(),
    {
      controls: true,
      seekToStartPlayingTime: 0,
      muted: false,
      isCustomTopNavBackEvent: false,
    }
  )
  const router = useRouter()
  const route = useRoute()
  const time = computed(() =>
    route.query.t ? Number(route.query.t) : props.seekToStartPlayingTime
  )
  const token = computed(() => appStore.getTokenState)

  const videoPlayer = ref<VideoJsPlayer>({} as VideoJsPlayer)

  const playerref = ref()

  const currentTime = ref(0)

  const tryWatchEnd = ref(false)

  const posterKey = computed(() => (props.poster ? getFileMD5Path(props.poster) : ''))

  const fetchPosterAction = () => {
    if (props.poster) {
      filesStore.fetchFile({ key: posterKey.value, src: props.poster })
    }
  }
  fetchPosterAction()

  const base64Poster = computed(() => {
    if (props.poster) {
      return filesStore.getFiles.get(posterKey.value)?.file || logo
    }
    return logo
  })

  const updatePoster = () => {
    videoPlayer.value.poster(base64Poster.value)
  }

  const handlePlay = () => {
    console.log('play 被触发')
    if (tryWatchEnd.value && !props.canWatch) {
      videoPlayer.value.pause()
      return
    }
  }

  const handlePause = () => {
    // console.log('paused 被触发')
    emits('paused')
  }

  const handleCanplaythrough = () => {
    console.log('Canplaythrough')
    if (
      (props.canWatch && videoPlayer.value.paused()) ||
      (props.videoType !== VideoPayTypeEnum.付费视频 && videoPlayer.value.paused())
    ) {
      videoPlayer.value.play()
    }
  }

  const handleTimeupdate = () => {
    currentTime.value = videoPlayer.value.currentTime()

    if (currentTime.value > 15 && !props.canWatch) {
      videoPlayer.value.pause()
      tryWatchEnd.value = true
      emits('tryWatchEnd')
    }
  }

  const handleLoadedmetadata = () => {
    if (time.value) {
      videoPlayer.value.currentTime(time.value)
    }
  }

  const handleFullscreenchange = () => {
    if (props.isCustomTopNavBackEvent && !videoPlayer.value.isFullscreen()) {
      videoPlayer.value.controls(false)
    }
  }

  const handleEvent = () => {
    videoPlayer.value.on('ended', () => {
      emits('playEnded')
    })

    videoPlayer.value.on('play', handlePlay)

    videoPlayer.value.on('pause', handlePause)

    videoPlayer.value.on('canplaythrough', handleCanplaythrough)

    videoPlayer.value.on('timeupdate', handleTimeupdate)

    videoPlayer.value.on('loadedmetadata', handleLoadedmetadata)

    videoPlayer.value.on('fullscreenchange', handleFullscreenchange)
  }

  const createPlayer = async () => {
    let src = `/api/m3u8/h5/decode?path=${props.videoUrl}`
    const source = { src, type }
    const autoplay = props.canWatch ?? !(props.videoType === VideoPayTypeEnum.付费视频)
    const o = {
      ...options,
      autoplay,
      preload: autoplay ? 'auto' : 'none',
      sources: [source],
      controls: props.controls,
      muted: props.muted,
    }

    videoPlayer.value = videojs(playerref.value as Element, o)
    videojs(playerref.value).src(src)
    setTimeout(() => {
      updatePoster()
      handleEvent()
    }, 0)
  }

  const switchFullscreenExposeFunc = () => {
    const isFullscreen = !videoPlayer.value.isFullscreen()
    isFullscreen ? videoPlayer.value.requestFullscreen() : videoPlayer.value.exitFullscreen()
    videoPlayer.value.controls(isFullscreen)
    return isFullscreen
  }

  const switchMutedExposeFunc = () => {
    const isMuted = !videoPlayer.value.muted()
    videoPlayer.value.muted(isMuted)
    return isMuted
  }

  watch(
    () => props.poster,
    () => {
      fetchPosterAction()
    },
    { deep: true }
  )

  watch(
    () => props.videoUrl,
    (v) => {
      if (v) {
        createPlayer()
      }
    },
    { deep: true }
  )

  watch(
    () => props.seekToStartPlayingTime,
    (seekToStartPlayingTime) => {
      if (!seekToStartPlayingTime) return

      if (videoPlayer.value) {
        videoPlayer.value.currentTime(seekToStartPlayingTime)
      } else {
        createPlayer()
      }
    },
    { deep: true }
  )

  onMounted(() => {
    if (!props.videoUrl) return
    createPlayer()
    let parientDom = document.getElementsByClassName('vjs-control-bar')[0]
    let backDom = document.createElement('button')
    backDom.innerHTML = '<i class="van-badge__wrapper van-icon van-icon-arrow-left"></i>返回'
    backDom.onclick = () => {
      if (props.isCustomTopNavBackEvent) {
        videoPlayer.value.exitFullscreen()
        videoPlayer.value.controls(false)
      } else {
        router.go(-1)
      }
    }
    backDom.style.cssText =
      'position: fixed; top: 5px; left: 10px; z-index: 1000; font-size: 14px; color: #fff; border: none;'
    parientDom.appendChild(backDom)
  })

  onBeforeUnmount(() => {
    if (videoPlayer.value?.dispose) {
      videoPlayer.value?.dispose()
    }
  })

  onUnmounted(() => {
    if (currentTime.value > 15 && props.canWatch) {
      emits('updateWatchHistory', currentTime.value)
    }

    filesStore.updateFileQuote({
      key: posterKey.value,
    })
  })

  defineExpose({
    switchFullscreenExposeFunc,
    switchMutedExposeFunc,
  })
</script>

<template>
  <div data-vjs-player t="ppppppbox">
    <video
      ref="playerref"
      id="player"
      :poster="logo"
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

    video {
      width: 100%;

      // object-fit: contain;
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
</style>
