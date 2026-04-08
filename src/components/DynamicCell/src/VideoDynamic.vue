<!--
 * @Author: lichunfeng
 * @Date: 2021-10-21 14:16:03 
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-22 16:05:38
 * @Description: 
-->
<template>
  <div class="videoBox" :style="{ height: size200 }">
    <div v-if="!vipStatus" class="authority" @click.stop="unlock(data)"></div>
    <video
      ref="myVideo"
      class="video-js vjs-default-skin vjs-big-play-centered"
      :title="videoKey"
      webkit-playsinline="true"
      :poster="base64Poster"
      playsinline
    ></video>
  </div>
</template>
<script lang="ts">
  export default {
    name: 'VideoDynamic',
  }
</script>
<script lang="ts" setup>
  import { ref, onMounted, onBeforeUnmount, computed, onUnmounted, watch } from 'vue'
  import Video from 'video.js'
  import { getFileMD5Path } from '/@/utils'
  import { filesStore } from '/@/store/modules/files'
  import videoCover from '/@/assets1/images/base_ic_default_video.png'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import { VipCenterPageEnum } from '/@/enums/pageEnum'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'
  const emits = defineEmits<{
    (event: 'playEnded'): void
    (event: 'playStart', mark: string): void
    (event: 'showReward', data: any): void
  }>()

  const props = defineProps<{
    data: { [propName: string]: any }
    dynamicId: number
  }>()

  const size200 = computed(() => useAdaptPx(200))

  const player = ref<any>(null)
  const myVideo = ref<any>(null)
  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const domain = computed(() => userInfo.value.imgDomain)
  const videoKey = computed(() => (props.dynamicId + new Date().getTime()).toString())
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
      // poster: base64Poster.value,
      sources: [
        {
          src: `/api/m3u8/h5/decode?path=${props.data.videoUrl}`,
          type: 'application/x-mpegURL',
        },
      ],
    }
  })

  const initVideo = () => {
    player.value = Video(myVideo.value, options.value)
    player.value.on('play', () => {
      const videos = document.getElementsByTagName('video')
      for (var j = videos.length - 1; j >= 0; j--) {
        if (videos[j].getAttribute('title') != videoKey.value) videos[j].pause()
      }
      // emits('playStart', props.data.dynamicId)
    })
    player.value.on('ended', () => {
      emits('playEnded')
    })
  }

  const unlock = (item: any) => {
    appStore.commitPermissionTip({ show: true, text: '权限不足', msg: '开通会员后查看' })
  }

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

  onMounted(() => {
    initVideo()
  })

  onBeforeUnmount(() => {
    player.value?.dispose()
  })

  onUnmounted(() => {
    filesStore.updateFileQuote({
      key: posterKey.value,
    })
  })
</script>
<style lang="less" scoped>
  .videoBox {
    width: 100%;
    position: relative;
    border-radius: 8px;
    overflow: hidden;

    .authority {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 990;
    }
  }
  :deep(.video-js) {
    width: 100%;
    height: 100%;
  }
  :deep(.vjs-paused .vjs-big-play-button, .vjs-paused.vjs-has-started .vjs-big-play-button) {
    display: block;
  }
  :deep(.video-js button.vjs-big-play-button) {
    top: 60%;
    left: 63%;
    // width: 56px;
    // border-radius: 50%;
    // margin: auto;
  }
</style>
