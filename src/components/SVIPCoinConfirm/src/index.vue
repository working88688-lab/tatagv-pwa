<!--
 * @Author: ZhangXin
 * @Date: 2022-06-25 11:43:23
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-06-30 17:48:38
 * @FilePath: /occident_app/src/components/SVIPCoinConfirm/src/index.vue
 * @Description: 
-->

<script lang="ts">
  export default {
    name: 'SVIPCoinConfirmComp',
  }
</script>

<script lang="ts" setup>
  import { computed, nextTick } from 'vue'
  import { useRouter } from 'vue-router'
  import { Overlay } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { VipCenterPageEnum } from '/@/enums/pageEnum'

  const router = useRouter()

  const showSVIPCoinConfirm = computed(() => appStore.checkShowSVIPCoinConfirm)

  const coinPrice = computed(() => appStore.getSVIPCoinConfirmCoinPrice)

  const onCloseBtnTap = () => {
    appStore.commitChangeShowSVIPCoinConfirm()
  }

  const onPurchaseBtnTap = () => {
    onCloseBtnTap()
  }

  const onSVIPBtnTap = () => {
    router.push({ name: VipCenterPageEnum.name })
    onCloseBtnTap()
  }
</script>

<template>
  <Overlay
    class="SVIP-coin-confirm-container"
    :show="showSVIPCoinConfirm"
    @click="onCloseBtnTap"
    :zIndex="99999"
  >
    <section class="confirm-panel">
      <p class="tip van-ellipsis">成为SVIP会员才能享受此功能哦</p>
      <div class="purchase-btn" @click="onPurchaseBtnTap">{{ coinPrice }}钻石购买</div>
      <div class="SVIP-btn" @click="onSVIPBtnTap">SVIP免费看</div>
      <img
        class="close-btn"
        src="/@/assets/sellWellLeaderboard/sell_well_leaderboard_confirm_close_icon.png"
        @click="onCloseBtnTap"
      />
    </section>
  </Overlay>
</template>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .SVIP-coin-confirm-container {
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);

    .confirm-panel {
      position: relative;
      margin: 30vh auto;
      width: 310px;
      height: 161px;
      border: 1px solid #ddc187;
      border-radius: 12px;
      background-color: #111111;
    }

    .tip {
      margin: 36px auto;
      text-align: center;
      font-size: 16px;
      color: #daae5b;
    }

    .purchase-btn,
    .SVIP-btn {
      position: absolute;
      bottom: 24px;
      display: flex;
      width: 120px;
      height: 41px;
      justify-content: center;
      align-items: center;
      font-size: 16px;
      color: white;
      border: 1px solid #ddc187;
      border-radius: 8px;
      background-color: black;
    }

    .purchase-btn {
      left: 27px;
    }

    .SVIP-btn {
      right: 27px;
    }

    .close-btn {
      position: absolute;
      right: -15px;
      top: -15px;
      width: 30px;
      height: 30px;
    }
  }
</style>
