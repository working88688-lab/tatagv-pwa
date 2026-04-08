<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/views/play/coms/Tips.vue
 * @Date: 2021-09-27 20:47:32
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-06-30 19:03:54
 * @Description: 
-->
<script lang="ts">
  import { VideoPayTypeEnum } from '/@/enums/videoEnum'
  import { computed } from 'vue'
  import type { VideoDetailType } from '/@/models/video/play'
  import { useGetVideo } from '../hooks'
  export default {
    name: 'Tips',
  }
</script>

<script lang="ts" setup>
  const props = defineProps<{
    video: VideoDetailType
  }>()
  const emits = defineEmits<{
    (event: 'buyed'): void
  }>()

  const videoType = computed(() => props.video.videoType)

  const tipText = computed(() =>
    videoType.value === VideoPayTypeEnum.VIP视频
      ? '购买VIP,观看完整视频'
      : videoType.value === VideoPayTypeEnum.付费视频
      ? '购买观看 完整视频'
      : ''
  )

  const cb = () => emits('buyed')

  const buyAction = useGetVideo(props.video, cb)
</script>

<template>
  <span @click="buyAction">{{ tipText }}</span>
</template>

<style lang="less" scoped>
  span {
    position: absolute;
    bottom: 20px;
    left: 16px;
    z-index: 510;
    display: inline-block;
    height: 28px;
    line-height: 28px;
    width: max-content;
    padding: 0 11px;
    font-size: 12px;
    font-family: PingFangSC-Regular;
    font-size: 13px;
    color: #ffffff;
    background: rgba(0, 0, 0, 0.52);
    border-radius: 14px;
  }
</style>
