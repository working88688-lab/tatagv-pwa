<!--
 * @Author: lichunfeng
 * @Date: 2021-10-21 14:16:03
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-23 21:55:28
 * @Description: 
-->
<template>
  <div class="videoBox">
    <video
      ref="myVideo"
      class="video-js vjs-default-skin vjs-big-play-centered"
      :title="data.url"
      webkit-playsinline="true"
      playsInline
      :poster="base64Poster"
    ></video>
  </div>
</template>
<script lang="ts">
  export default {
    name: 'SmPlayer',
  }
</script>
<script lang="ts" setup>
  import { ref, onMounted, onBeforeUnmount, computed, watch } from 'vue'
  import Video from 'video.js'
  import 'video.js/dist/video-js.css'
  import { getFileMD5Path } from '/@/utils'
  import { filesStore } from '/@/store/modules/files'
  import videoCover from '/@/assets1/images/base_ic_default_video.png'
  import { appStore } from '/@/store/modules/app'
  import { AiStencil } from '/@/models/ai'

  const props = defineProps<{
    data: AiStencil
  }>()

  const emits = defineEmits<{
    (event: 'paused'): void
    (event: 'playStart', mark: string): void
  }>()

  const player = ref<any>(null)
  const myVideo = ref<any>(null)
  const domain = computed(() => appStore.getUserInfoState.imgDomain)
  const posterUrl = computed(() => domain.value + props.data.originalImg)
  const posterKey = computed(() => getFileMD5Path(posterUrl.value))
  filesStore.fetchFile({ key: posterKey.value, src: posterUrl.value })
  const base64Poster = computed(() => filesStore.getFiles.get(posterKey.value)?.file || videoCover)
  const options = computed(() => {
    return {
      autoplay: false,
      preload: 'none',
      controls: true,
      loop: false,
      sources: [
        {
          // src: `${props.data.playPath}`,
          src: `/api/m3u8/h5/decode?path=${props.data.fileName}`,
          type: 'application/x-mpegURL',
        },
      ],
    }
  })

  const updatePoster = () => {
    if (player.value) player.value.poster(base64Poster.value)
  }

  watch(
    () => base64Poster.value,
    (v) => {
      if (v) {
        updatePoster()
      }
    }
  )

  const initVideo = () => {
    player.value = Video(myVideo.value, options.value)
    player.value.on('play', () => {
      emits('playStart', props.data.playPath)
    })
    player.value.on('pause', () => {
      emits('paused')
    })
  }

  const pause = () => {
    player.value.pause()
  }

  onMounted(() => {
    initVideo()
  })

  onBeforeUnmount(() => {
    player.value?.dispose()
  })
</script>
<style lang="less" scoped>
  .videoBox {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  :deep(.video-js) {
    width: 100%;
    height: 100%;
    .vjs-poster {
      background-size: contain;
    }
  }
  :deep(.vjs-paused .vjs-big-play-button, .vjs-paused.vjs-has-started .vjs-big-play-button) {
    display: block;
  }
  :deep(.video-js button.vjs-big-play-button) {
    margin: auto;
    .vjs-icon-placeholder {
      display: flex;
      justify-content: center;
    }
  }
</style>
