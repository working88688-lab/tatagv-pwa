<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 19:05:06
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 09:37:30
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Type1',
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
  <div class="type1">
    <StationTitle :station="station" />
    <div class="list">
      <div class="video" v-for="video in props.station.videoList">
        <VideoCell :video="video" />
      </div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .type1 {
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
