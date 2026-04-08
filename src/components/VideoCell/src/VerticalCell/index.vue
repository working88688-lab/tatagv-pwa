<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/VideoCell/src/VerticalCell/index.vue
 * @Date: 2021-09-14 15:22:53
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-10-10 09:56:21
 * @Description: 
-->
<script lang="ts">
  import { computed } from 'vue'
  import type { VideoType } from '/@/models/video/index'
  import { PlayPageEnum, ShortVideoPlayPageEnum } from '/@/enums/pageEnum'

  import { useRouter } from 'vue-router'

  import {
    useShortVideoActiveIdCache,
    useShortVideosCache,
  } from '/@/hooks/web/useShortVideosCacheAndRead'

  export default {
    name: `VerticalCell`,
  }
</script>

<script lang="ts" setup>
  import { Image } from '/@/components/Image'

  const props = withDefaults(
    defineProps<{
      video: VideoType
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      type?: number
      shortVideos?: VideoType[]
    }>(),
    {
      fit: 'cover',
      type: 1,
    }
  )

  const router = useRouter()

  const coverImageSrc = computed(() =>
    props.video.verticalImg && props.video.verticalImg.length
      ? props.video.verticalImg[0]
      : props.video.coverImg && props.video.coverImg.length
      ? props.video.coverImg[0]
      : ''
  )

  const emits = defineEmits<{
    (event: 'action'): void
  }>()

  function jump2Play() {
    if (props.video.editing) {
      props.video.selected = !props.video.selected
      emits('action')
      return
    }
    if (props.video.videoStatus === 1 || props.video.videoStatus === 3) {
      return
    }

    if (props.type === 1) {
      router.push({
        path: `${PlayPageEnum.jump}${props.video.videoId}`,
      })
      return
    }
    if (!props.shortVideos) {
      return
    }
    useShortVideosCache(props.shortVideos)
    useShortVideoActiveIdCache(props.video.videoId)
    router.push(`${ShortVideoPlayPageEnum.jump}`)
  }
</script>

<template>
  <lazy-component class="aaa">
    <a @click="jump2Play" class="cell">
      <div :class="props.type === 1 ? 'cover' : 'cover1'">
        <Image :src="coverImageSrc" :fit="fit" />
        <div
          class="review-cotainer"
          v-if="props.type != 1 && video.videoStatus != 2 && video.videoStatus"
        >
          <img
            src="/@/assets1/mine/reviewing.png"
            alt=""
            v-if="video.videoStatus == 1"
            class="ing"
          />
          <img
            src="/@/assets1/mine/review_n.png"
            alt=""
            v-if="video.editing && !video.selected"
            class="check"
          />
          <img
            src="/@/assets1/mine/review_s.png"
            alt=""
            v-if="video.editing && video.selected"
            class="check"
          />
          <span class="reason" v-if="video.videoStatus === 3">{{
            video.notPass ? video.notPass : '审核不通过'
          }}</span>
        </div>
      </div>
      <div class="title">{{ video.title }}</div>
    </a>
  </lazy-component>
</template>

<style lang="less" scoped>
  .aaa {
    width: 100%;
    height: 100%;
  }

  .cell {
    width: 100%;
    height: 100%;
    white-space: wrap;

    .cover {
      width: 119px;
      height: 162px;
      position: relative;
      overflow: hidden;
      border-radius: 3px;
      text-align: center;

      & > div {
        width: 100%;
        height: 100%;
      }
    }

    .cover1 {
      width: 182px;
      height: 238px;
      position: relative;
      overflow: hidden;
      border-radius: 3px;
      text-align: center;
      position: relative;

      & > div {
        width: 100%;
        height: 100%;
      }

      .review-cotainer {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        border-radius: 3px;
        background-color: rgba(0, 0, 0, 0.5);

        .ing {
          position: absolute;
          right: 10px;
          bottom: 12px;
          width: 29px;
          height: 37px;
        }

        .check {
          position: absolute;
          right: 10px;
          top: 12px;
          width: 24px;
          height: 24px;
        }

        .reason {
          position: absolute;
          left: 10px;
          top: 10px;
          color: white;
          font-size: 12px;
        }
      }
    }

    .title {
      font-family: PingFangSC-Medium;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0.44px;
      text-align: left;
      text-overflow: ellipsis;
      margin-top: 8px;
      overflow: hidden;
      white-space: nowrap;
      width: 100%;
    }
  }
</style>
