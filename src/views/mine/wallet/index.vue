<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/wallet/index.vue
 * @Date: 2021-09-29 22:43:53
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 14:55:21
 * @Description: 钱包
-->
<script lang="ts">
import { onMounted } from 'vue'
import { appStore } from '/@/store/modules/app'
import { UserWalletPageEnum } from '/@/enums/pageEnum'
import { useRouter } from 'vue-router'

export default {
  name: UserWalletPageEnum.name,
}
</script>

<script lang="ts" setup>
import Balance from './coms/Balance.vue'
import Recharge from './coms/Recharge.vue'
import Page from '/@/layouts/page'
const router = useRouter()
onMounted(() => {
  appStore.updateUserBaseInfo()
  appStore.fetchUserAssetsInfo()
})
</script>

<template>
  <Page :loading="false" class="view">
    <Balance />
    <Recharge />
  </Page>
</template>

<style lang="less" scoped>
.view {
  background-color: rgb(16, 17, 22);
}
</style>
