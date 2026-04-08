<!--
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/components/System/src/Empty/index.vue
 * @Date: 2021-09-23 22:28:11
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-12-27 18:54:20
 * @Description: 
-->

<script lang="ts">
  export default {
    name: 'Empty',
  }
</script>

<script lang="ts" setup>
  const props = withDefaults(
    defineProps<{
      code?: number
      isFull?: boolean
    }>(),
    {
      isFull: true,
    }
  )
</script>

<template>
  <section class="none" :class="isFull ? 'full' : ''">
    <img src="/@/assets/ic_none.png" />
    <br />
    <span>空空的什么都没有</span>
  </section>
</template>

<style scoped lang="less">
  .full {
    height: 100vh;
    min-height: 100vh;
  }

  .none {
    position: relative;
    text-align: center;
    padding: 140px 0;

    img {
      display: inline-block;
      width: 120px;
      height: auto;
    }

    span {
      font-size: 14px;
      color: #666666;
      letter-spacing: 0;
    }
  }
</style>
