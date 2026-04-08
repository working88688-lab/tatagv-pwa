<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/shortVideoPlay/index.vue
 * @Date: 2022-07-05 20:09:43
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-19 16:42:14
 * @Description: 
-->
<script lang="ts">
  import { ShortVideoPlayPageEnum } from '/@/enums/pageEnum'
  import { computed, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { shortVideoStore } from '/@/store/modules/shortVideo'
  import { Splayer1 } from '/@/components/Splayer1'
  export default {
    name: ShortVideoPlayPageEnum.name,
  }
</script>
<script lang="ts" setup>
  import Page from '/@/layouts/page'
  import { Swipe, SwipeItem, Icon } from 'vant'
  import { useShortVideosRead } from '/@/hooks/web/useShortVideosCacheAndRead'
  import VideoItem from '/@/views/wonderful/Coms/VideoItem.vue'
  import { useFetchChangeLike, useFetchChangeAttention } from '/@/views/wonderful/hooks'

  // const route = useRoute()
  const router = useRouter()
  const idPrefix = `short-video-play-page-`

  shortVideoStore.updateTeleportToElementIdPrefix(idPrefix)

  const { videoList, activedId, activedIndex, changeActivedIndex } = useShortVideosRead()
  if (!videoList.length || !activedId.value || activedIndex.value === -1) {
    router.push('/')
  }

  const reanderList = computed(() => [
    activedIndex.value,
    activedIndex.value + -1,
    activedIndex.value + 1,
  ])

  const onChangeLike = async (videoId: number) => {
    const target = videoList.find((item) => item.videoId === videoId)

    if (!target) return
    useFetchChangeLike(target)
  }
  async function onChangeAttention(videoId: number) {
    const target = videoList.find((item) => item.videoId === videoId)
    if (!target) return
    useFetchChangeAttention(target)
  }
  const current = ref(activedIndex.value)
  function handleChange(v: number) {
    current.value = v
  }
</script>

<template>
  <Page :loading="false" class="shortvideoplaypage">
    <div class="back" @click="router.back">
      <Icon name="arrow-left" />
    </div>
    <section class="palyer_qwww">
      <Swipe
        vertical
        class="swwww111"
        :initial-swipe="activedIndex"
        :loop="false"
        @change="handleChange"
        :show-indicators="false"
      >
        <SwipeItem v-for="(v, idx) in videoList" :key="v.videoId" :curent="idx">
          <template v-if="current === idx - 1 || current === idx || current === idx + 1">
            <Splayer1 :videoId="v.videoId" :video="v" :key="v.videoId" :current="current === idx" />
          </template>
        </SwipeItem>
      </Swipe>
    </section>
  </Page>
</template>
<style lang="less" scoped>
  .back {
    width: max-content;
    position: fixed;
    left: 10px;
    top: 20px;
    color: #fff;
    font-size: 28px;
    z-index: 999;
  }
  .palyer_qwww {
    width: 100%;
    height: calc(100vh - constant(safe-area-inset-bottom) - 20px - constant(safe-area-inset-top));
    height: calc(100vh - env(safe-area-inset-bottom) - 20px - env(safe-area-inset-top));
    position: fixed;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    background: #000;
    .swwww111 {
      height: 100%;
      background: #000;
    }
  }
</style>
<style lang="less">
  .palyer_qwww {
    height: calc(100vh - constant(safe-area-inset-bottom) - 20px - constant(safe-area-inset-top));
    height: calc(100vh - env(safe-area-inset-bottom) - 20px - env(safe-area-inset-top));
    .swwww111 {
      width: 100%;
      height: 100%;
      .van-swipe-item {
        position: relative;
        width: 100%;
        height: 100%;
      }
    }
  }
</style>
