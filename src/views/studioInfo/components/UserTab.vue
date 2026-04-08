<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 15:43:13
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-28 09:39:15
 * @Description: 
-->
<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 15:43:13
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-28 09:35:03
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'UserTab',
  }
</script>
<script setup lang="ts">
  import { Tabs, Tab } from 'vant'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'
  import LongVideo from './LongVideo.vue'
  import ShortVideo from './ShortVideo.vue'
  import { ref } from 'vue'
  import Collect from './Collect.vue'
  import SearchH from './SearchH.vue'
  const props = defineProps<{
    id: number
  }>()
  const { modelActive, swipeable, checkIsRender } = useVanTabsProps(0)
  const word = ref('')
  function handleSearch(v: string) {
    word.value = v
  }
</script>
<template>
  <div class="user_tabs">
    <Tabs v-model:active="modelActive" shrink sticky :swipeable="swipeable" animated>
      <Tab title="长视频">
        <SearchH @handleSearch="handleSearch" />
        <LongVideo :word="word" :idx="0" :userId="id" v-if="checkIsRender(0)" />
      </Tab>
      <Tab title="短视频">
        <SearchH @handleSearch="handleSearch" />
        <ShortVideo :word="word" :idx="1" :userId="id" v-if="checkIsRender(1)" />
      </Tab>
      <Tab title="合集">
        <Collect :userId="id" v-if="checkIsRender(2)" />
      </Tab>
    </Tabs>
  </div>
</template>
<style lang="less" scoped>
  .user_tabs {
    margin-top: 15px;
  }
</style>

<style lang="less">
  .user_tabs {
    .van-tabs {
      .van-tabs__wrap {
        position: relative;
        background: #14151d;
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
          background: #14151d;

          .van-tab {
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #a4a4b2;
            letter-spacing: 0.5px;
            margin-right: 15px;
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
