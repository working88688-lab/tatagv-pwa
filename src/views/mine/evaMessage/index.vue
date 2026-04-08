<!--
 * @Author: zi_qi
 * @Date: 2021-12-22 21:50:23
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-06-27 17:26:59
 * @Description: 
-->
<script lang="ts">
import { EvaMessagePageEnum } from '/@/enums/pageEnum'
export default {
  name: EvaMessagePageEnum.name,
}
</script>

<script setup lang="ts">
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import UserInformation from '/@/views/mine/message/coms/userInformation.vue';
</script>

<template>
  <Page :loading="false">
    <HeaderTab title="评论" />
    <UserInformation :informationType="4" />
  </Page>
</template>

<style lang="less" scoped>
</style>
