<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 19:41:50
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 09:50:11
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Type3',
  }
</script>
<script setup lang="ts">
  import { VerticalCell } from '/@/components/VideoCell'
  import { StationType } from '/@/models/home'
  import StationTitle from './StationTitle.vue'
  import { HomeHScroll } from '/@/components/Scroll'
  const props = defineProps<{
    station: StationType
  }>()
</script>
<template>
  <div class="type3">
    <StationTitle :station="station" />
    <HomeHScroll>
      <div class="list">
        <div class="video" v-for="video in props.station.videoList">
          <VerticalCell :video="video" :shortVideos="props.station.videoList" />
        </div>
      </div>
    </HomeHScroll>
  </div>
</template>
<style lang="less" scoped>
  .list {
    display: inline-flex;
    padding-left: 14px;
    .video {
      width: 119px;
      margin-right: 8px;
    }
  }
</style>
