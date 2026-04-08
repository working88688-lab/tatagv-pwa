<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/GoldCoinTip/src/index.vue
 * @Date: 2021-11-17 23:19:27
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-21 15:03:16
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { UserWalletPageEnum } from '/@/enums/pageEnum'

  export default {
    name: 'GoldCoinTip',
  }
</script>

<script lang="ts" setup>
  import { Overlay } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { computed } from 'vue'

  const router = useRouter()
  const isShow = computed(() => appStore.getIsViewGoldCoinTip)

  const closeGoldCoinTip = () => {
    appStore.commitChangeIsViewGoldCoinTip(false)
  }

  const open = () => {
    router.push({ name: UserWalletPageEnum.name })
    closeGoldCoinTip()
  }
</script>

<template>
  <Overlay :show="isShow" @click="closeGoldCoinTip" :zIndex="22222">
    <section @click.stop>
      <div class="tttt">购买失败</div>
      <div class="ttt">钻石不足暂时无法购买</div>
      <div>
        <button class="c" @click="closeGoldCoinTip">取消</button>
        <button class="a" @click="open">立即充值</button>
      </div>
    </section>
  </Overlay>
</template>

<style lang="less" scoped>
  section {
    margin: 30vh auto 0;
    width: 286px;
    height: 194px;
    background: #ffffff;
    border-radius: 12px;
    padding-bottom: 0px;

    .tttt {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
      padding-top: 44px;
    }
    .ttt {
      font-family: PingFangSC-Medium;
      font-size: 15px;
      color: #666666;
      letter-spacing: 0;
      margin: 6px auto 0;
    }

    div {
      width: 90%;
      // margin-top: 30px;
      margin: 33px auto 0;
      display: flex;
      justify-content: space-around;

      button {
        display: inline-block;
        border: none;
        outline: none;
        width: 120px;
        height: 41px;
        border-radius: 20px;
      }

      .c {
        background: #e6e6e6;
        border-radius: 20.7px;
        font-family: PingFangSC-Regular;
        font-size: 15px;
        color: #666666;
        letter-spacing: 0px;
      }

      .a {
        background: #f5008d;
        border-radius: 20.7px;
        font-family: PingFangSC-Medium;
        font-size: 15px;
        color: #ffffff;
        letter-spacing: 0.83px;
      }
    }
  }
</style>
