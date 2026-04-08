<!--
 * @Author: lichunfeng
 * @FilePath: /bls/src/views/account/wallet/coms/IncomeTabs.vue
 * @Date: 2021-11-04 18:17:30
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-05-16 11:21:14
 * @Description: 社区
-->
<template>
  <Tabs ref="tabs" class="profit_tab" v-model:active="modelActive" sticky swipeable animated background="#f8f8f8"
    title-inactive-color="#444" title-active-color="#333">
    <Tab title="视频收益" class="tabTitle">
      <IncomeList :type="1" :date="date" v-if="checkIsRender(0)" />
    </Tab>
    <Tab title="推片收益" class="tabTitle">
      <IncomeList :type="2" :date="date" v-if="checkIsRender(1)" />
    </Tab>
    <Tab title="骑士团收益" class="tabTitle">
      <IncomeList :type="3" :date="date" v-if="checkIsRender(2)" />
    </Tab>
    <Tab title="GIF收益" class="tabTitle">
      <IncomeList :type="4" :date="date" v-if="checkIsRender(2)" />
    </Tab>

  </Tabs>
</template>

<script lang="ts">
export default {
  name: 'IncomeTabs',
}
</script>

<script lang="ts" setup>
import { Tab, Tabs } from 'vant'
import IncomeList from './IncomeList.vue'
import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'

const props = defineProps<{
  date?: any
}>()

const { modelActive, checkIsRender } = useVanTabsProps(0)
</script>

<style lang="less">
// * {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
// }

// img {
//   display: block;
// }

.profit_tab {
  width: 100%;

  .van-tabs__wrap {
    .van-tabs__nav {
      .van-tab {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #444;
        letter-spacing: 0;
      }

      .van-tab--active {
        font-family: PingFangSC-Medium;
        font-size: 15px;
        letter-spacing: 0;
        color: #333;
      }

      .van-tabs__line {
        background-color: #333;
      }
    }
  }
}
</style>
