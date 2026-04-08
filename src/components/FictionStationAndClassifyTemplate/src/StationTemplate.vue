<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/FictionStationAndClassifyTemplate/src/StationTemplate.vue
 * @Date: 2023-02-22 16:40:01
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-24 15:43:30
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'FictionStationTemplate',
  }
</script>

<script lang="ts" setup>
  import { FictionCell } from '/@/components/FictionCell'
  import { FictionBaseType } from '/@/models/fiction'
  defineProps<{
    fictionList: FictionBaseType[]
  }>()
</script>

<template>
  <ul class="list">
    <li v-for="fiction in fictionList" :key="fiction.fictionId">
      <FictionCell :fiction="fiction" />
    </li>
  </ul>
</template>

<style lang="less" scoped>
  ul.list {
    display: grid;
    grid-template: 1fr / 1fr 1fr 1fr;
    column-gap: 5px;
    row-gap: 12px;

    li {
      overflow: hidden;
    }
  }
</style>
