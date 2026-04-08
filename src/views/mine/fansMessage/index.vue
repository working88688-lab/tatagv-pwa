<!--
 * @Author: zi_qi
 * @Date: 2021-12-22 21:50:23
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-06-27 17:28:50
 * @Description: 
-->
<script lang="ts">
import { FansMessagePageEnum } from '/@/enums/pageEnum'

export default {
  name: FansMessagePageEnum.name,
}
</script>

<script setup lang="ts">
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import UserInformation from '/@/views/mine/message/coms/userInformation.vue';
</script>

<template>
  <Page :loading="false">
    <HeaderTab title="粉丝" />
    <UserInformation :informationType="5" />

  </Page>
</template>

<style lang="less" scoped>
</style>
