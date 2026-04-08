<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/VideoCell/src/Cell/index.vue
 * @Date: 2021-09-14 15:22:53
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-01 16:59:22
 * @Description: 
-->
<script lang="ts">
  import { computed } from 'vue'
  import type { VideoType } from '/@/models/video/index'
  import { PlayPageEnum } from '/@/enums/pageEnum'
  export default {
    name: `VideoCell`,
  }
</script>

<script lang="ts" setup>
  import { Image } from '/@/components/Image'
  import { SortNo } from '/@/components/SortNo'
  import { useRouter } from 'vue-router'

  const props = withDefaults(
    defineProps<{
      video: VideoType

      title?: boolean
      fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
      isVertical?: boolean
      type?: number
      sort?: number | undefined
      rec?: boolean
    }>(),
    {
      title: true,
      fit: 'cover',
      isVertical: false,
      type: 1,
      rec: false,
    }
  )

  const emits = defineEmits<{
    (event: 'checkRecVideo', videoId: number): void
  }>()
  const coverImageSrc = computed(() =>
    props.isVertical ? props.video.verticalImg[0] : props.video.coverImg[0] ?? ''
  )
  const router = useRouter()
  function toPlay() {
    if (props.rec) {
      emits('checkRecVideo', props.video.videoId)
    } else {
      router.push({
        path: `${PlayPageEnum.jump}${props.video.videoId}`,
      })
    }
  }
</script>

<template>
  <lazy-component class="aaa">
    <div @click="toPlay" class="cell">
      <div class="cover">
        <Image :src="coverImageSrc" :fit="fit" />
        <div v-if="sort" class="sortNo">
          <SortNo :sort="sort" />
        </div>
      </div>
      <div v-if="!!title" class="title-ellipsis">{{ video.title }}</div>
    </div>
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
    display: block;

    .cover {
      width: 182px;
      height: 104px;
      position: relative;
      overflow: hidden;
      border-radius: 3px;
      text-align: center;

      img {
        width: 100%;
        height: 100%;
      }
      .sortNo {
        position: absolute;
        top: 0;
        left: 0;
      }
    }

    .title-ellipsis {
      width: 100%;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0.44px;
      text-align: left;
      word-wrap: break-word;
      word-break: break-all;
      text-overflow: ellipsis;
      margin-top: 8px;
      overflow: hidden;
      white-space: nowrap;
    }
  }
</style>
