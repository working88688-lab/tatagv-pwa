<!--
 * @Author: wangdazhuang
 * @Date: 2024-09-12 19:19:34
 * @LastEditTime: 2025-07-03 10:20:10
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @Description: 
 * @FilePath: /tianya_app/src/views/ads/index.vue
-->
<script lang="ts">
  export default {
    name: 'DynamicApplicationIconAds',
  }
</script>
<script setup lang="ts">
  import { Tab, Tabs } from 'vant'
  import { computed, ref } from 'vue'
  import DynamicApplicationIconAdsList from './List.vue'
  import { adStore } from '/@/store/modules/ads'

  const active = ref(0)
  const adStations = computed(() => adStore.getDynamicAdStations)
</script>
<template>
  <main class="apps_tabssss">
    <Tabs v-model="active" :swipeable="false" :ellipsis="true" shrink offset-top="11.11111vw">
      <Tab v-for="(item, index) in adStations" :title="item.stationName" :key="index">
        <DynamicApplicationIconAdsList :station-id="item.stationId" />
      </Tab>
    </Tabs>
  </main>
</template>
<style lang="less" scoped></style>

<style lang="less">
  .apps_tabssss {
    padding-bottom: 80px;
    background-color: #fff;

    .van-tabs {
      background-color: #fff;
      .van-tabs__wrap {
        background-color: #fff;
        position: relative;
        background: none;

        .van-tabs__nav {
          background-color: #fff;
          .van-tab {
            color: #666;
            margin-right: 10px;
            font-size: 16px;
            font-weight: 500;
          }
          .van-tab--active {
            color: #666;
          }
          .van-tabs__line {
            width: 20px;
            height: 3px;
            border-radius: 2px;
            // background-color: #f3bd2e;
            background-image: linear-gradient(to left, rgba(255, 0, 0, 0), #f00 0%);
            bottom: 17px;
          }
        }
      }
    }
  }
</style>
