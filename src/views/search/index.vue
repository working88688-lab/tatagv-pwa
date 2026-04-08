<!--
 * @Author: lichunfeng
 * @Date: 2021-12-09 19:30:09
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:25:21
 * @Description: 
-->

<script lang="ts">
  import { useRouter } from 'vue-router'

  import { SearchPageEnum, SearchResultPageEnum } from '/@/enums/pageEnum'
  import { searchStore } from '/@/store/modules/search'

  export default {
    name: SearchPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'
  import { Sticky, Search } from 'vant'
  import Page from '/@/layouts/page'
  import ic_search from '/@/assets/search/ic_search.png'
  import History from './components/History.vue'
  import Tags from './components/Tags.vue'
  import { fetchSearchHotTags, fetchSearchTagList } from '/@/apiFetchHooks/search'
  const router = useRouter()
  const word = ref('')
  const { data: hottags, run } = fetchSearchHotTags()
  const { data: tagList, run: tagAll } = fetchSearchTagList()
  function handleCancle() {
    router.back()
  }
  function handleSearch() {
    if (!word.value) return
    searchStore.updateSearchHistoryList(word.value)
    const t = encodeURIComponent(word.value)
    router.push({
      path: `${SearchResultPageEnum.jump}${t}`,
    })
  }
  onMounted(() => {
    run()
    tagAll()
  })
</script>

<template>
  <Page class="search-page" :loading="false">
    <Sticky>
      <div class="search">
        <div class="inp">
          <Search
            v-model="word"
            :leftIcon="ic_search"
            placeholder="请输入搜索内容"
            background="none"
            @search="handleSearch"
          />
        </div>
        <div class="back" @click="handleCancle">取消</div>
      </div>
    </Sticky>
    <History />
    <Tags title="热门标签" :tags="hottags!" />
    <div v-for="tag in tagList">
      <Tags :title="tag.tagsTitle" :tags="tag.tagsList!" />
    </div>
  </Page>
</template>

<style lang="less" scoped>
  .search-page {
    padding-bottom: 20px;
    background: #000;
    .search {
      width: 400px;
      height: 50px;
      background-image: linear-gradient(270deg, #ad54ae 0%, #5265b0 100%);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      .inp {
        width: 321px;
        height: 30px;
        border: 1px solid #ffffff;
        border-radius: 15px;
      }
      .back {
        margin-left: 10px;
        font-family: PingFangSC-Medium;
        font-size: 15px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
  }
</style>
<style lang="less">
  .search-page {
    .van-search {
      padding: 0;
      background: none;
      height: 30px;
      .van-search__content {
        background: none;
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
