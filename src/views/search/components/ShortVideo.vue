<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:28:22
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-08 10:35:37
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ShortVideo',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { useFetchByKeyWord } from '/@/apiFetchHooks/fiction/search'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VerticalCell } from '/@/components/VideoCell'
  import { VideoType } from '/@/models/video'
  import { dataReporter } from '/@/modules/dataReport'
  const props = defineProps<{ word: string; idx: number }>()
  const { fetchParams, ...config } = useFetchByKeyWord<VideoType>({
    searchType: 2,
    searchWord: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 1) {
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
      click_item_type_key: 'short_video',
      click_item_type_name: '短视频',
      click_position: index + 1,
    })
  }
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div class="video" v-for="(video, index) in config.dataList.value">
        <VerticalCell
          :video="video"
          :shortVideos="config.dataList.value"
          :type="2"
          @click="onItemClick(video, index)"
        />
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
