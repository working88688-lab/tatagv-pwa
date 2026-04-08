<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:28:22
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-10-10 10:21:43
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ShortVideo',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { VerticalCell } from '/@/components/VideoCell'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { useFetchUserVideos } from '/@/apiFetchHooks/user'

  const props = defineProps<{ word: string; idx: number; userId: number }>()

  const { fetchParams, ...config } = useFetchUserVideos({
    videoMark: 2,
    userId: props.userId,
    pageSize: 10,
    title: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 1) {
      fetchParams.title = v[0]
      config.refresh()
    }
  })
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div class="video" v-for="video in config.dataList.value">
        <VerticalCell :video="video" :type="2" :shortVideos="config.dataList.value" />
      </div>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 15px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }
</style>
