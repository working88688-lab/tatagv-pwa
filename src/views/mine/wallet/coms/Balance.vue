<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/wallet/coms/Balance.vue
 * @Date: 2021-11-25 11:22:10
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 15:41:57
 * @Description: 
-->
<script lang="ts">
import { computed } from 'vue'
import { appStore } from '/@/store/modules/app'
import { UserWalletDetailsPageEnum, WithDrawPageEnum, ProfitDetailPageEnum } from '/@/enums/pageEnum';
import { Icon } from 'vant';
export default {
  name: 'Balance',
}
</script>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
const userAssets = computed(() => appStore.getUserAssets)
const router = useRouter()
const back = () => {
  router.go(-1)
}

</script>

<template>
  <section class="box">
    <div class="balance_view">
      <span class="title">我的余额</span>
      <div class="center">
        <span>¥{{ userAssets.bala ?? 0 }}</span>
        <img src="/@/assets1/mine/wallet/witharaw_btn.png" alt="" @click="router.push({ path: WithDrawPageEnum.path })">
      </div>
      <div class="bottom">
        <img src="/@/assets1/mine/wallet/gold_icon.png" alt="">
        <span @click="router.push({ path: ProfitDetailPageEnum.path })">我的钱包收益 ></span>
        <div class="bbb">金币余额：{{ userAssets.gold ?? 0 }}</div>
      </div>
    </div>
    <header>
      <div class="tab_back" @click="back">
        <div class="back_img">
          <Icon name="arrow-left" :color="'#fff'" />
        </div>
      </div>
      <div class="titlexx">充值金币</div>
      <span @click="router.push({ path: UserWalletDetailsPageEnum.path })">明细</span>
    </header>
  </section>
</template>

<style lang="less" scoped>
.box {
  width: 100%;
  height: 210px;
  position: relative;
  background: url('/@/assets1/mine/wallet/wallet_bg.png') no-repeat;
  background-size: 100% 150px;

  .balance_view {
    position: absolute;
    width: 94%;
    height: 140px;
    bottom: 0;
    left: 3%;
    background: url('/@/assets1/mine/wallet/balance_bg.png') no-repeat;
    background-size: 100% 100%;
    text-align: left;

    .title {
      display: block;
      font-size: 12px;
      color: #939393;
      margin-left: 3%;
      margin-top: 17px;
    }

    .center {
      width: 94%;
      margin: 0 auto;
      margin-top: 14px;
      height: 36px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      span {
        font-size: 26px;
        color: white;
      }

      img {
        width: 112px;
        height: 36px;
      }
    }

    .bottom {
      width: 94%;
      margin: 0 auto;
      height: 21px;
      display: flex;
      margin-top: 18px;
      justify-content: space-between;
      align-items: center;
      color: white;
      position: relative;

      img {
        width: 20px;
        height: 21px;
      }

      span {
        font-size: 18px;
      }

      .bbb {
        position: absolute;
        top: 0;
        left: 32px;
        height: 21px;
        line-height: 21px;
        font-size: 18px;
        text-align: left;
      }
    }
  }

  header {
    position: fixed;
    width: 94%;
    left: 3%;
    top: 12px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .tab_back {
      display: flex;
      align-items: center;
      z-index: 999;

      .back_img {
        font-size: 24px;
      }
    }

    .titlexx {
      font-weight: medium;
      font-size: 18px;
      color: white;
    }

    span {
      font-weight: medium;
      font-size: 14px;
      color: white;
    }
  }

}
</style>
