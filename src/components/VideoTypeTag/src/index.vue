<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/VideoTypeTag/src/index.vue
 * @Date: 2021-09-11 18:11:04
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-14 11:42:10
 * @Description: 
-->
<script lang="ts">
  import { VideoPayTypeEnum } from '/@/enums/videoEnum'
  import { computed } from 'vue'

  export default {
    name: 'VideoTypeTag',
  }
</script>

<script setup lang="ts">
  type PropsType = {
    videoType: VideoPayTypeEnum
    price: number
  }

  const props = withDefaults(defineProps<PropsType>(), {
    videoType: VideoPayTypeEnum.VIP视频,
  })

  const className = computed(() => [
    props.videoType === VideoPayTypeEnum.VIP视频
      ? 'vip'
      : props.videoType === VideoPayTypeEnum.付费视频
      ? 'pay'
      : 'aaa',
  ])
</script>

<template>
  <span :class="className">{{ price }}</span>
</template>

<style scoped lang="less">
  span {
    position: absolute;
    top: 2px;
    right: 2px;
    z-index: 1;
    font-size: 0;
    display: inline-block;
    width: 24px;
    height: 25px;

    &.vip {
      background: url('/@/assets/comics/vipjb.png') no-repeat center center / 100% auto;
      color: rgba(0, 0, 0, 0);
      font-size: 0;
    }

    &.pay {
      background: url('/@/assets/comics/goldjb.png') no-repeat center center / 100% auto;
      font-size: 8px;
      color: #fbde0b;
      letter-spacing: 0;
      display: inline-flex;
      flex-direction: row;
      justify-content: center;
      align-items: flex-end;
    }
  }
</style>
