<!--
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/views/sys/errorPage.vue
 * @Date: 2021-09-03 17:16:27
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-29 16:14:46
 * @Description: 
-->
<script lang="ts">
  import { NotFoundPageEnum } from '/@/enums/pageEnum'
  export default {
    name: NotFoundPageEnum.name,
  }
</script>

<script setup lang="ts">
  import Page from '/@/layouts/page'
</script>

<template>
  <Page :loading="false">
    <div class="icon">
      <img src="/@/assets/errors/base_ic_search_empty.png" />
      <br />
      <span>迷路了? 去首页逛逛吧~</span>
      <br />
      <RouterLink to="/"> 首页 </RouterLink>
    </div>
  </Page>
</template>

<style scoped lang="less">
  .icon {
    padding-top: 20vh;
    text-align: center;
    img {
      width: 50%;
      margin: 0 auto;
    }

    a {
      display: inline-block;
      width: 30%;
      margin: 12px auto;
      padding: 6px 0;
      color: #f6378f;
      border: solid 1px #f6378f;
      border-radius: 30px;
    }
  }
</style>
