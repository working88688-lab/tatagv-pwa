<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 10:00:18
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:25:50
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'History',
  }
</script>
<script setup lang="ts">
  import { computed } from '@vue/reactivity'
  import { useRouter } from 'vue-router'
  import { SearchResultPageEnum } from '/@/enums/pageEnum'
  import { searchStore } from '/@/store/modules/search'
  const hisList = computed(() => searchStore.getSearchHistoryList)
  const router = useRouter()
  function handleClear() {
    searchStore.clearSearchHistory()
  }
  function handleSearch(v: string) {
    searchStore.updateSearchHistoryList(v)
    const t = encodeURIComponent(v)
    router.push({
      path: `${SearchResultPageEnum.jump}${t}`,
    })
  }
</script>
<template>
  <div class="hiss" v-if="hisList.length">
    <div class="title">
      <span class="t">历史搜索</span>
      <span class="clear" @click="handleClear">清空</span>
    </div>
    <div class="list">
      <div class="his" @click="handleSearch(his)" v-for="his in hisList">{{ his }}</div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .hiss {
    width: 372px;
    margin: 20px auto 0;
    .title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      span {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
    .list {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      grid-row-gap: 12px;
      grid-column-gap: 10px;
      margin-top: 14px;
      .his {
        max-width: 66px;
        height: 23px;
        border: 1px solid #acabb1;
        border-radius: 11.5px;
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #cccbce;
        letter-spacing: 0;
        line-height: 23px;
        overflow: hidden;
      }
    }
  }
</style>
