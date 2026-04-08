<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 16:45:39
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 16:57:17
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'SearchH',
  }
</script>
<script setup lang="ts">
  import { Search } from 'vant'
  import { ref } from 'vue'
  import ic_search from '/@/assets/search/ic_search.png'
  const emits = defineEmits<{
    (event: 'handleSearch', word: string): void
  }>()

  const word = ref('')
  function handleSearch() {
    if (!word.value) return
    emits('handleSearch', word.value)
  }
</script>
<template>
  <div class="search_h">
    <div class="inp">
      <Search
        v-model="word"
        :leftIcon="ic_search"
        placeholder="请输入搜索内容"
        background="none"
        @search="handleSearch"
      />
    </div>
    <div class="back" @click="handleSearch">搜索</div>
  </div>
</template>
<style lang="less" scoped>
  .search_h {
    width: 372px;
    display: flex;
    align-items: center;
    margin: 20px auto 0;
    justify-content: space-between;

    .inp {
      width: 322px;
      height: 30px;
      border-radius: 15px;
      overflow: hidden;
    }
    .back {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #a4a4b2;
      letter-spacing: 0.5px;
    }
  }
</style>
<style lang="less">
  .search_h {
    .van-search {
      padding: 0;
      background: none;
      height: 30px;
      .van-search__content {
        background: #262736;
        height: 30px;
        display: flex;
        align-items: center;
        .van-field__left-icon {
          margin-top: 3px;
        }
        .van-field__control {
          color: #fff;
        }
      }
    }
  }
</style>
