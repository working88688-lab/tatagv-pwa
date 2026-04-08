<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:06:55
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 19:02:30
 * @Description: 
-->
<template>
  <Swipe class="my-swipe" :autoplay="autoplay" @change="change">
    <SwipeItem v-for="(item, index) in covers" :key="index">
      <SmPlayer
        ref="player"
        v-if="item.type == 1"
        :data="item"
        @playStart="playStart"
        @paused="paused"
      />
      <lazy-component v-else style="width: 100%; height: 100%; background: #0f1428">
        <Image :src="item.url || item" />
      </lazy-component>
    </SwipeItem>
  </Swipe>
</template>

<script lang="ts">
  export default {
    name: 'UserCovers',
  }
</script>

<script lang="ts" setup>
  import { ref, computed } from 'vue'
  import { Swipe, SwipeItem } from 'vant'

  import SmPlayer from './SmPlayer.vue'
  import Image from '/@/components/Pic/index.vue'
  import { useComputedStyle } from '/@/hooks/web/useComputedStyle'

  const props = defineProps<{
    covers: Array<any>
  }>()

  const autoplay = ref<any>(3000)
  const player = ref<any>(null)

  const change = () => {
    const videos = document.getElementsByTagName('video')
    for (var j = videos.length - 1; j >= 0; j--) {
      if (!videos[j].paused) videos[j].pause()
    }
  }

  const playStart = () => {
    autoplay.value = undefined
  }

  const paused = () => {
    autoplay.value = 3000
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  .my-swipe {
    width: 100%;
    height: 350px;
    background: url('/@/assets1/images/base_ic_default_video_vertical.png') no-repeat;
    background-size: 100% 100%;
  }
</style>
