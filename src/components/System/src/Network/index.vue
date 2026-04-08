<!--
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/components/System/src/Network/index.vue
 * @Date: 2022-03-08 21:04:36
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-20 19:01:11
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Network',
  }
</script>

<script lang="ts" setup>
  withDefaults(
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
    <img src="/@/assets1/icons/network.png" />
    <br />
    <span>网络吃撑坏掉啦~</span>
  </section>
</template>

<style lang="less" scoped>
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
