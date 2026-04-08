<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/ComicsStationAndClassifyTemplate/src/StationTemplate.vue
 * @Date: 2023-02-22 16:40:01
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-22 20:51:10
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'StationTemplate',
  }
</script>

<script lang="ts" setup>
  import { ComicsCell } from '/@/components/ComicsCell'
  import { ComicsType } from '/@/models/comics'
  const props = defineProps<{
    comicsList: ComicsType[]
  }>()
</script>

<template>
  <ul class="list">
    <li v-for="comics in comicsList" :key="comics.comicsId">
      <ComicsCell :comics="comics" />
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
