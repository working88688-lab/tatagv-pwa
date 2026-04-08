<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 19:05:06
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-08 11:09:24
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Type4',
  }
</script>
<script setup lang="ts">
  import { VideoCell } from '/@/components/VideoCell'
  import { StationType } from '/@/models/home'
  import StationTitle from './StationTitle.vue'
  const props = defineProps<{
    station: StationType
  }>()
</script>
<template>
  <div class="type4">
    <StationTitle :station="station" />
    <div class="list">
      <template v-for="(video, i) in props.station.videoList" :key="video.videoId">
        <div v-if="i < 4" class="video">
          <VideoCell :video="video" :sort="i < 3 ? i + 1 : undefined" />
        </div>
      </template>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .type4 {
    .list {
      width: 372px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(2, 182px);
      grid-column-gap: 8px;
      grid-row-gap: 12px;
    }
  }
</style>
