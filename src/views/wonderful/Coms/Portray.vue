<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/wonderful/Coms/Portray.vue
 * @Date: 2023-03-03 10:46:05
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-09 11:47:46
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Portray',
  }
</script>

<script lang="ts" setup>
  import { Tab, Tabs } from 'vant'
  import { useFetchPortrayClassifyList } from '/@/apiFetchHooks/portray'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'
  import PortrayList from './PortrayList.vue'
  const { data } = useFetchPortrayClassifyList()
  const { modelActive, swipeable, checkIsRender } = useVanTabsProps(0)
</script>

<template>
  <section class="sectionsssss">
    <Tabs
      animated
      lazyRender
      shrink
      :swipeable="swipeable"
      v-model:active="modelActive"
      class="portrayclassifylist"
    >
      <Tab v-for="(classify, idx) in data ?? []" :title="classify.title">
        <PortrayList :classId="classify.classId" v-if="checkIsRender(idx)" />
      </Tab>
    </Tabs>
  </section>
</template>

<style lang="less" scoped>
  .sectionsssss {
    padding-top: var(--van-tabs-line-height);
  }
</style>

<style lang="less">
  .sectionsssss {
    .van-tabs__nav {
      background: none;
      background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0) 80%);
    }

    .van-tab {
      color: rgba(255, 255, 255, 0.7);
      font-size: 16px;
      letter-spacing: 1.8px;
    }

    .van-tab.van-tab--active {
      color: #ffffff;
      font-size: 16px;
      letter-spacing: 1px;
    }
    .van-tabs__line {
      width: 26px;
      height: 2.5px;
      border-radius: 2px;
      background: #ffffff;
    }
  }
</style>
