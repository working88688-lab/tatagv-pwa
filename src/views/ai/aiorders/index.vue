<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2025-10-29 14:40:26
 * @LastEditors: wdz
 * @Description: 
 * @FilePath: /nantong/src/views/ai/aiorders/index.vue
-->
<template>
  <Page :loading="false" class="view">
    <HeaderTab title="记录" />
    <Tabs
      ref="tabs"
      class="tabs"
      v-model:active="active"
      swipeable
      animated
      sticky
      shrink
      offset-top="12.5vw"
      :lazy-render="true"
      :line-height="2"
    >
      <Tab title="AI去衣" class="tabTitle"> <Airc /></Tab>
      <Tab title="AI换脸" class="tabTitle"> <Aiorders :type="2" /></Tab>
      <!-- <Tab title="AI视频" class="tabTitle"><Aiorders :type="3" /> </Tab> -->
      <Tab title="自定义换脸" class="tabTitle"><Aiorders :type="4" /> </Tab>
    </Tabs>
  </Page>
</template>

<script lang="ts">
  import { AIOrdersPageEnum } from '/@/enums/aiPageEnum'
  export default {
    name: AIOrdersPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { Tab, Tabs } from 'vant'
  import { ref } from 'vue'
  import Aiorders from './coms/Aiorders.vue'
  import Airc from './coms/Airc.vue'
  import { HeaderTab } from '/@/components/HeaderTab'
  import Page from '/@/layouts/page'
  const active = ref(0)
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  .tabs {
    width: 100%;
  }
  :deep(.van-tabs__wrap) {
    background: rgb(20, 21, 29);
    .van-tabs__nav {
      background: rgb(20, 21, 29);
    }
    .van-tab {
      border-radius: 12.5px;
      margin-right: 10px;
      font-size: 12px;
      text-align: center;
      color: #7b808e;
      padding: 0 10px;
      height: 25px;
      line-height: 25px;
    }
    .van-tab--active {
      background-color: #7c40ff;
      color: #fff;
    }
    .van-tabs__line {
      display: none;
    }
  }
</style>
