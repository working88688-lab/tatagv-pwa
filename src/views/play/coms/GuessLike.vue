<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 16:43:14
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-01 16:58:03
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'GuessLike',
  }
</script>
<script setup lang="ts">
  import { useFetchGuessLike } from '/@/apiFetchHooks/video/guessLike'
  import { VideoCell } from '/@/components/VideoCell'
  const props = defineProps<{
    videoId: number
  }>()
  const emits = defineEmits<{
    (event: 'checkRecVideo', videoId: number): void
  }>()
  function checkRecVideo(v: number) {
    emits('checkRecVideo', v)
  }
  const { data } = useFetchGuessLike({ videoId: props.videoId })
</script>
<template>
  <div class="guess">
    <div class="title">
      <div class="icon"></div>
      <div class="t">猜你喜欢</div>
    </div>
    <div class="list">
      <div class="video" v-for="video in data">
        <VideoCell :video="video" :rec="true" @checkRecVideo="checkRecVideo" />
      </div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .guess {
    margin-top: 20px;
    .title {
      display: flex;
      align-items: center;
      .icon {
        width: 4px;
        height: 17px;
        background: #b940ff;
      }
      .t {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
        margin-left: 6px;
      }
    }
    .list {
      width: 372px;
      margin: 12px auto 0;
      display: grid;
      grid-template-columns: repeat(2, 182px);
      grid-column-gap: 8px;
      grid-row-gap: 12px;
    }
  }
</style>
