<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/FictionStationAndClassifyTemplate/src/ClassifyTemplate.vue
 * @Date: 2023-02-22 16:40:11
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-24 15:43:12
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'FictionClassifyTemplate',
  }
</script>

<script lang="ts" setup>
  import { FictionCell } from '/@/components/FictionCell'
  import { FictionBaseType } from '/@/models/fiction'
  import { HomeHScroll } from '/@/components/Scroll'
  defineProps<{
    fictionList: FictionBaseType[]
  }>()
</script>

<template>
  <HomeHScroll>
    <ul class="list">
      <li v-for="fiction in fictionList" :key="fiction.fictionId">
        <FictionCell :fiction="fiction" />
      </li>
    </ul>
  </HomeHScroll>
</template>

<style lang="less" scoped>
  ul.list {
    display: inline-block;
    padding-right: 6px;
    li {
      display: inline-block;
      overflow: hidden;
      position: relative;
      width: 38.888888vw;
      margin-right: 6px;
    }
  }
</style>
