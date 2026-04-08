<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/VideoCell/src/Cell/index.vue
 * @Date: 2021-09-14 15:22:53
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-08 11:32:56
 * @Description: 
-->
<script lang="ts">
  export default {
    name: `SortNo`,
  }
</script>

<script lang="ts" setup>
  import ic_sort_1 from '/@/assets/sys/ic_sort_1.png'
  import ic_sort_2 from '/@/assets/sys/ic_sort_2.png'
  import ic_sort_3 from '/@/assets/sys/ic_sort_3.png'
  import ic_sort_more from '/@/assets/sys/ic_sort_more.png'
  const props = defineProps<{
    sort: number
  }>()

  const bg = (n: number) => {
    switch (n) {
      case 1:
        return ic_sort_1
      case 2:
        return ic_sort_2
      case 3:
        return ic_sort_3
      default:
        return ic_sort_more
    }
  }
</script>

<template>
  <div class="sort">
    <img :src="bg(sort)" class="bg" />
    <span>TOP{{ sort }}</span>
  </div>
</template>

<style lang="less" scoped>
  .sort {
    width: 52px;
    height: 19px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: PingFangSC-Semibold;
    font-size: 12px;
    color: #ffffff;
    letter-spacing: 0;
    .bg {
      width: 100%;
      height: 100%;
    }
    span {
      position: absolute;
      margin-right: 5px;
    }
  }
</style>
