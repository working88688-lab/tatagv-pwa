<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:18:58
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 14:06:28
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'LongVideo',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { dataReporter } from '../../../modules/dataReport'
  import { useFetchByKeyWord } from '/@/apiFetchHooks/fiction/search'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VideoCell } from '/@/components/VideoCell'
  import { VideoType } from '/@/models/video'
  const props = defineProps<{ word: string; idx: number }>()
  const { fetchParams, ...config } = useFetchByKeyWord<VideoType>({
    searchType: 1,
    searchWord: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 0) {
      fetchParams.searchWord = v[0]
      config.refresh()
    }
  })
  onMounted(() => {
    config.run()
  })
  const route = useRoute()
  const onItemClick = (item: VideoType, index: number) => {
    dataReporter.keywordEvent({
      event: 'keyword_click',
      click_item_id: item.videoId,
      keyword: route.params.t as string,
      click_item_type_key: 'video',
      click_item_type_name: '长视频',
      click_position: index + 1,
    })
  }
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div class="video" v-for="(video, index) in config.dataList.value">
        <VideoCell :video="video" @click="onItemClick(video, index)" />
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
