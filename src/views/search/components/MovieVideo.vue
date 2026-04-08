<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:35:51
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 14:12:07
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'MoiveVideo',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { dataReporter } from '../../../modules/dataReport'
  import { useFetchByKeyWord } from '/@/apiFetchHooks/fiction/search'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VerticalCell } from '/@/components/VideoCell'
  import { VideoType } from '/@/models/video'
  const props = defineProps<{ word: string; idx: number }>()
  const { fetchParams, ...config } = useFetchByKeyWord<VideoType>({
    searchType: 3,
    searchWord: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 2) {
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
      click_item_type_key: 'movie',
      click_item_type_name: '电影',
      click_position: index + 1,
    })
  }
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div class="video" v-for="(video, index) in config.dataList.value">
        <VerticalCell :video="video" @click="onItemClick(video, index)" />
      </div>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 15px auto 0;
    display: grid;
    grid-template-columns: repeat(3, 119px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }
</style>
