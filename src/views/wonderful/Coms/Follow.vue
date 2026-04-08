<script lang="ts">
  export default {
    name: 'Follow',
  }
</script>

<script lang="ts" setup>
  import VideoItem from './VideoItem.vue'
  import { Swipe, SwipeItem } from 'vant'
  import { computed, onMounted, ref } from 'vue'
  import { useFetchAttentionShortVideoList } from '/@/apiFetchHooks/video/short'
  import { useFetchChangeLike, useFetchChangeAttention } from '../hooks'
  import { Splayer } from '/@/components/Splayer'
  const props = defineProps<{
    idPrefix: string
  }>()
  const { ...config } = useFetchAttentionShortVideoList()
  config.run()

  const activedIndex = ref(0)

  const reanderList = computed(() => [
    activedIndex.value,
    activedIndex.value + -1,
    activedIndex.value + 1,
  ])

  const changeActivedIndex = (index: number) => {
    activedIndex.value = index
    if (index + 5 > config.dataList.value.length) {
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
  const current = ref(0)
  function handleChange(v: number) {
    current.value = v
    if (config.dataList.value && v === config.dataList.value.length - 2) {
      config.loadMore()
    }
  }
</script>

<template>
  <section class="palyer_q" v-if="config.dataList.value && config.dataList.value.length">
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
  <div class="none" v-else>
    <img src="/@/assets/ic_none.png" />
  </div>
</template>

<style lang="less" scoped>
  .none {
    width: 40%;
    padding: 200px 0 0 0;
    margin: 0 auto;
    img {
      width: 100%;
    }
  }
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
