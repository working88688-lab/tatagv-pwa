<!--
 * @Author: lichunfeng
 * @Date: 2021-10-21 14:16:03
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-22 16:06:14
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
  import { getFileMD5Path } from '/@/utils'
  import { filesStore } from '/@/store/modules/files'
  import videoCover from '/@/assets1/images/base_ic_default_video.png'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    data: { [propName: string]: any }
  }>()

  const emits = defineEmits<{
    (event: 'paused'): void
    (event: 'playStart', mark: string): void
  }>()

  const player = ref<any>(null)
  const myVideo = ref<any>(null)
  const domain = computed(() => appStore.getUserInfoState.imgDomain)
  const posterUrl = computed(() => domain.value + props.data.coverImg[0])
  const posterKey = computed(() => getFileMD5Path(posterUrl.value))
  filesStore.fetchFile({ key: posterKey.value, src: posterUrl.value })
  const base64Poster = computed(() => filesStore.getFiles.get(posterKey.value)?.file || videoCover)
  const options = computed(() => {
    return {
      autoplay: false,
      preload: 'none',
      controls: true,
      loop: true,
      sources: [
        {
          src: `/api/m3u8/h5/decode?path=${props.data.url}`,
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
      emits('playStart', props.data.url)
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
  }
  :deep(.vjs-paused .vjs-big-play-button, .vjs-paused.vjs-has-started .vjs-big-play-button) {
    display: block;
  }
  :deep(.video-js button.vjs-big-play-button) {
    margin: auto;
  }
</style>
