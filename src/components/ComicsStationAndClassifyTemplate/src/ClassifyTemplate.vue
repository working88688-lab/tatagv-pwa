<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/ComicsStationAndClassifyTemplate/src/ClassifyTemplate.vue
 * @Date: 2023-02-22 16:40:11
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-22 21:03:21
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ClassifyTemplate',
  }
</script>

<script lang="ts" setup>
  import { ComicsCell } from '/@/components/ComicsCell'
  import { ComicsType } from '/@/models/comics'
  import { HomeHScroll } from '/@/components/Scroll'

  const props = defineProps<{
    comicsList: ComicsType[]
  }>()
</script>

<template>
  <HomeHScroll>
    <ul class="list">
      <li v-for="comics in comicsList" :key="comics.comicsId">
        <ComicsCell :comics="comics" />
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
