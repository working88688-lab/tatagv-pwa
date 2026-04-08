<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/System/src/Loading/index.vue
 * @Date: 2021-09-17 18:41:16
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-09 12:04:05
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Loading',
  }
</script>
<script lang="ts" setup>
  import { Loading } from 'vant'
  withDefaults(
    defineProps<{
      isFull?: boolean
    }>(),
    {
      isFull: true,
    }
  )
</script>

<template>
  <section :class="isFull ? 'full' : ''">
    <Loading type="spinner" color="#1989fa" />
  </section>
</template>

<style scoped>
  section {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    text-align: center;
    padding-top: 80px;
  }
  .full {
    height: 100vh;
    min-height: 100vh;
  }
</style>
