<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 14:01:16
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-04 16:18:45
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Photo',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useFetchByKeyWord } from '/@/apiFetchHooks/fiction/search'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { WaterFall } from '/@/components/WaterFall '
  import { ProtrayBaseType } from '/@/models/portray'
  const props = defineProps<{ word: string; idx: number }>()
  const { fetchParams, ...config } = useFetchByKeyWord<ProtrayBaseType>({
    searchType: 4,
    searchWord: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 3) {
      fetchParams.searchWord = v[0]
      config.refresh()
    }
  })
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <PullRefreshList :config="config">
    <WaterFall :photoList="config.dataList.value" />
  </PullRefreshList>
</template>
