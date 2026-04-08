<!--
 * @Author: zi_qi
 * @Date: 2022-06-29 21:40:05
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:24:59
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Tags',
  }
</script>
<script setup lang="ts">
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { SearchResultPageEnum, VideoTagPageEnum } from '/@/enums/pageEnum'
  import { VideoType } from '/@/models/video'
  import { searchStore } from '/@/store/modules/search'

  const props = defineProps<{
    info: VideoType
  }>()
  const router = useRouter()
  const tag1 = computed(() => {
    if (props.info.videoType === 1) {
      return 'VIP'
    }
    if (props.info.videoType === 2) {
      return `${props.info.price}金币`
    }
  })
  const tags = computed(() => props.info.tagTitles.slice(0, 3))
  function handletag(v: string) {
    searchStore.updateSearchHistoryList(v)
    const t = encodeURIComponent(v)
    router.push({
      path: `${SearchResultPageEnum.jump}${t}`,
    })
  }
</script>
<template>
  <div class="tags">
    <ul>
      <li class="type" v-if="tag1">{{ tag1 }}</li>
      <li v-for="tag in tags" @click="handletag(tag)">{{ tag }}</li>
    </ul>
  </div>
</template>
<style lang="less" scoped>
  .tags {
    display: flex;
    margin: 10px auto;
    justify-content: space-between;
    ul {
      display: flex;

      li {
        width: max-content;
        padding: 0 6px;
        height: 21px;
        border: 1px solid #acabb1;
        border-radius: 2px;
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #cccbce;
        letter-spacing: 0;
        line-height: 21.5px;
        text-align: center;
        margin-right: 8px;
      }
      .type {
        background: rgba(44, 38, 63, 0.57);
        border: 1px solid #fee041;
        border-radius: 2px;
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #fee041;
        letter-spacing: 0;
        padding: 0 9px;
      }
    }
    .ll {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #999999;
      margin-right: 10px;
    }
  }
</style>
