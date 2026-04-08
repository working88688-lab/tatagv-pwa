<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 10:48:13
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 14:04:42
 * @Description: 
-->
<script lang="ts">
  export default {
    name: SearchResultPageEnum.name,
  }

  function useFetchByKeyWord() {
    throw new Error('Function not implemented.')
  }
</script>
<script setup lang="ts">
  import { SearchResultPageEnum } from '/@/enums/pageEnum'
  import { Sticky, Search, Tabs, Tab } from 'vant'
  import Page from '/@/layouts/page'
  import ic_search from '/@/assets/search/ic_search.png'
  import { useRoute, useRouter } from 'vue-router'
  import { ref } from 'vue'
  import { searchStore } from '/@/store/modules/search'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'
  import LongVideo from '../components/LongVideo.vue'
  import ShortVideo from '../components/ShortVideo.vue'
  import MovieVideo from '../components/MovieVideo.vue'
  import UserList from '../components/UseList.vue'
  import Photo from '../components/Photo.vue'
  const route = useRoute()
  const word = ref(route.params.t.toString() || '')
  const { modelActive, swipeable, checkIsRender } = useVanTabsProps(0)
  const router = useRouter()
  const inp = ref(word.value)
  function handleCancle() {
    router.back()
  }
  function handleSearch() {
    if (!inp.value) return
    searchStore.updateSearchHistoryList(inp.value)
    word.value = inp.value
  }
</script>
<template>
  <Page class="result-page" :loading="false">
    <Sticky>
      <div class="search">
        <div class="inp">
          <Search
            v-model="inp"
            :leftIcon="ic_search"
            placeholder="请输入搜索内容"
            background="none"
            @search="handleSearch"
          />
        </div>
        <div class="back" @click="handleCancle">取消</div>
      </div>
    </Sticky>
    <div class="tabs">
      <Tabs v-model:active="modelActive" offsetTop="12.5vw" sticky :swipeable="swipeable" animated>
        <Tab title="长视频">
          <LongVideo :word="word" :idx="0" v-if="checkIsRender(0)" />
        </Tab>
        <Tab title="短视频">
          <ShortVideo :word="word" :idx="1" v-if="checkIsRender(1)" />
        </Tab>
        <Tab title="电影">
          <MovieVideo :word="word" :idx="2" v-if="checkIsRender(2)" />
        </Tab>
        <Tab title="基图">
          <Photo :word="word" :idx="3" v-if="checkIsRender(3)" />
        </Tab>
        <Tab title="用户">
          <UserList :word="word" :idx="4" v-if="checkIsRender(4)" />
        </Tab>
      </Tabs>
    </div>
  </Page>
</template>
<style lang="less" scoped>
  .result-page {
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
  .result-page {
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
  .result-page {
    .van-tabs {
      .van-tabs__wrap {
        position: relative;
        background: #000;
        position: relative;
        &::after {
          width: 372px;
          content: '';
          height: 1px;
          background: #292a31;
          position: absolute;
          bottom: 0;
          left: 14px;
        }
        .van-tabs__nav {
          background: #000;
          .van-tab {
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #a4a4b2;
            letter-spacing: 0.5px;
          }
          .van-tab--active {
            font-family: PingFangSC-Medium;
            font-size: 16px;
            color: #b93fff;
            letter-spacing: 0.5px;
          }
          .van-tabs__line {
            width: 50px;
            height: 3px;
            background: #b93fff;
          }
        }
      }
    }
  }
</style>
