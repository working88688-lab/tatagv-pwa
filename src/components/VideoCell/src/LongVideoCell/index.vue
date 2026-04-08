<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/VideoCell/src/LongVideoCell/index.vue
 * @Date: 2021-09-14 15:22:53
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-09 17:37:47
 * @Description: 
-->
<script lang="ts">
import { computed } from 'vue'
import type { VideoType } from '/@/models/video/index'
import { PlayPageEnum } from '/@/enums/pageEnum'
import { useRouter } from 'vue-router'
export default {
  name: `LongVideoCell`,
}
</script>

<script lang="ts" setup>
import { Image } from '/@/components/Image'
import { SortNo } from '/@/components/SortNo'
import { useNumFormat } from '/@/hooks/community/useHooks'
import Moment from 'moment'
Moment.locale('zh-cn')
const format = (val: any) => Moment(val).format('YYYY.MM.DD')

const props = withDefaults(
  defineProps<{
    video: VideoType

    title?: boolean
    fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'
    isVertical?: boolean
    sort?: number | undefined
  }>(),
  {
    title: true,
    fit: 'cover',
    isVertical: false,
  }
)
const emits = defineEmits<{
  (event: 'action'): void
}>()
const coverImageSrc = computed(() =>
  props.isVertical ? props.video.verticalImg[0] : props.video.coverImg[0] ?? ''
)
const router = useRouter()

function jumpTo() {
  if (props.video.editing) {
    props.video.selected = !props.video.selected
    emits('action')
    return
  }
  if (props.video.videoStatus === 1 || props.video.videoStatus === 3) {
    return
  }
  router.push({
    path: `${PlayPageEnum.jump}${props.video.videoId}`,
  })
}
</script>

<template>
  <lazy-component class="aaa">
    <div @click="jumpTo()" class="cell">
      <div class="edit" v-if="video.editing">
        <img src="/@/assets1/mine/review_n.png" alt="" v-if="!video.selected" class="check" />
        <img src="/@/assets1/mine/review_s.png" alt="" v-if="video.selected" class="check" />
      </div>
      <div class="cover">
        <Image :src="coverImageSrc" :fit="fit" />
        <div class="review-cotainer" v-if="video.videoStatus != 2 && video.videoStatus">
          <img src="/@/assets1/mine/reviewing.png" alt="" v-if="video.videoStatus == 1" />
          <span class="reason" v-if="video.videoStatus === 3">{{
            video.notPass ? video.notPass : '审核不通过'
          }}</span>
        </div>
        <div v-if="sort" class="sortNo">
          <SortNo :sort="sort" />
        </div>
      </div>
      <div class="right">
        <div v-if="!!title" class="title">{{ video.title }}</div>
        <div class="bbb">
          <span>{{ useNumFormat(video.fakeWatchNum) }}次播放</span>
          <span>{{ format(video.createdAt) }}发布</span>
        </div>
      </div>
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
  height: 104px;
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  text-align: left;

  .edit {
    margin-right: 15px;
    width: 24px;
    height: 24px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .cover {
    width: 182px;
    height: 104px;
    overflow: hidden;
    border-radius: 3px;
    position: relative;

    .sortNo {
      position: absolute;
      top: 0;
      left: 0;
    }

    .review-cotainer {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      border-radius: 3px;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 29px;
        height: 37px;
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

  .right {
    flex: 1;
    margin-left: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .title {
      font-size: 13px;
      color: white;
      margin-top: 10px;
    }

    .bbb {
      height: 15px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;

      span {
        font-size: 9px;
        color: #a4a4b2;
        letter-spacing: 0.32px;
        margin-right: 10px;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
}
</style>
