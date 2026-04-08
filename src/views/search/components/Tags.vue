<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 10:14:30
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:26:00
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Tags',
  }
</script>
<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { SearchResultPageEnum } from '/@/enums/pageEnum'
  import { TagType } from '/@/models/video'
  import { searchStore } from '/@/store/modules/search'

  const props = defineProps<{
    title: string
    tags: TagType[]
  }>()
  const router = useRouter()

  function handleSearch(v: string) {
    searchStore.updateSearchHistoryList(v)
    const t = encodeURIComponent(v)

    router.push({
      path: `${SearchResultPageEnum.jump}${t}`,
    })
  }
</script>
<template>
  <div class="tags">
    <div class="title">{{ props.title }}</div>
    <div class="list">
      <div class="tag" @click="handleSearch(tag.tagsTitle)" v-for="tag in props.tags">{{
        tag.tagsTitle
      }}</div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .tags {
    width: 372px;
    margin: 20px auto 0;
    .title {
      text-align: left;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #ffffff;
      letter-spacing: 0;
    }
    .list {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      grid-row-gap: 12px;
      grid-column-gap: 10px;
      margin-top: 14px;
      .tag {
        height: 27px;
        line-height: 27px;
        background: rgba(66, 55, 101, 0.5);
        border-radius: 13.5px;
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #b940ff;
        letter-spacing: 0;
        max-width: 66px;
        overflow: hidden;
      }
    }
  }
</style>
