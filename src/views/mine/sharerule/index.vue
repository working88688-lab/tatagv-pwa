<!--
  * @Author: wangdazhuang
  * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-03-04 16:00:05
 * @LastEditors: wangdazhuang
  * @Description: 
 * @FilePath: /nantong_app/src/views/mine/sharerule/index.vue
 -->
<template>
  <Page :loading="false" class="view">
    <HeaderTab title="分享技巧" />
    <div class="img1"></div>
    <div class="img2" @click="router.back()"></div>
  </Page>
</template>
 
<script lang="ts">
import { ShareRulePageEnum } from '/@/enums/pageEnum'
export default {
  name: ShareRulePageEnum.name,
}
</script>
 
<script lang="ts" setup>
import Page from '/@/layouts/page'
import { useRouter } from 'vue-router'
import { HeaderTab } from '/@/components/HeaderTab'
const router = useRouter()
</script>
 
<style lang="less" scoped>
.view {
  position: relative;
  padding-bottom: 10px;

  .img1 {
    width: 349px;
    height: 363px;
    margin-left: 5%;
    margin-top: 20px;
    background: url('/@/assets1/mine/share/sahre_rule1.png') no-repeat;
    background-size: 100% 100%;

  }

  .img2 {
    width: 115px;
    height: 15px;
    margin-left: 5%;
    margin-top: 15px;
    background: url('/@/assets1/mine/share/share_rule2.png') no-repeat;
    background-size: 100% 100%;
  }
}
</style>
 