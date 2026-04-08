<!--
 * @Author: zi_qi
 * @Date: 2021-12-22 21:52:03
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-06-27 17:29:11
 * @Description: 
-->
<script lang="ts">
import { LikeMessagePageEnum } from '/@/enums/pageEnum'

export default {
  name: LikeMessagePageEnum.name,
}
</script>
<script setup lang="ts">
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import UserInformation from '/@/views/mine/message/coms/userInformation.vue';

</script>

<template>
  <Page :loading="false">
    <HeaderTab title="点赞" />
    <UserInformation :informationType="6" />
  </Page>
</template>

<style lang="less" scoped>
</style>
