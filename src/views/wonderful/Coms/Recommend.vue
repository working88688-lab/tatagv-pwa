<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/wonderful/Coms/Recommend.vue
 * @Date: 2023-02-20 15:47:06
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-07-11 20:35:52
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Recommend',
  }
</script>

<script lang="ts" setup>
  import { Swipe, SwipeItem } from 'vant'
  import { computed, ref } from 'vue'
  import { useFetchShortVideoList } from '/@/apiFetchHooks/video/short'
  import { useFetchChangeLike, useFetchChangeAttention } from '../hooks'
  import { Splayer } from '/@/components/Splayer'
  import { VideoType } from '/@/models/video'

  const props = defineProps<{
    idPrefix: string
  }>()

  const { ...config } = useFetchShortVideoList()
  config.run()

  const activedIndex = ref(0)
  const current = ref(0)
  const reanderList = computed(() => [
    activedIndex.value,
    activedIndex.value + -1,
    activedIndex.value + 1,
  ])

  function handleChange(v: number) {
    current.value = v
    if (config.dataList.value && v === config.dataList.value.length - 2) {
      config.loadMore()
    }
  }
  function onChangeLike(videoId: number) {
    const target = config.dataList.value.find((item) => item.videoId === videoId)
    if (!target) return
    useFetchChangeLike(target)
  }
  function onChangeAttention(videoId: number) {
    const target = config.dataList.value.find((item) => item.videoId === videoId)
    if (!target) return
    useFetchChangeAttention(target)
  }
</script>

<template>
  <section class="palyer_q">
    <Swipe
      vertical
      class="swwww"
      :initial-swipe="0"
      :loop="false"
      @change="handleChange"
      :show-indicators="false"
    >
      <SwipeItem v-for="(v, idx) in config.dataList.value" :key="v.videoId" :curent="idx">
        <template v-if="current === idx - 1 || current === idx || current === idx + 1">
          <Splayer :videoId="v.videoId" :video="v" :key="v.videoId" :current="current === idx" />
        </template>
      </SwipeItem>
    </Swipe>
  </section>
</template>

<style lang="less" scoped>
  .palyer_q {
    width: 100%;
    height: calc(100vh - constant(safe-area-inset-bottom) - 77px - constant(safe-area-inset-top));
    height: calc(100vh - env(safe-area-inset-bottom) - 77px - env(safe-area-inset-top));
    position: fixed;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    background: #000;
    .swwww {
      height: 100%;
      background: #000;
    }
  }
</style>
<style lang="less">
  .palyer_q {
    .swwww {
      width: 100%;
      height: 100%;
      .van-swipe-item {
        position: relative;
        width: 100%;
        height: calc(
          100vh - constant(safe-area-inset-bottom) - constant(safe-area-inset-top) - 90px
        );
        height: calc(100vh - env(safe-area-inset-bottom) - env(safe-area-inset-top) - 90px);
      }
    }
  }
</style>
