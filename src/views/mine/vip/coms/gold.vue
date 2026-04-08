<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-02-22 11:41:14
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /new_zy_app/src/views/mine/vip/coms/gold.vue
-->
<template>
  <section>
    <span class="title">我的余额</span>
    <div class="xxx">
      <span class="ttt">¥</span>
      <div class="b">{{ userAssets.bala }}</div>
      <div class="with_draw" @click="router.push({ path: WithDrawPageEnum.path })">提现</div>
    </div>
    <div class="yyy">
      <span class="gold_title">钻石余额：</span>
      <span class="pppp">{{ userAssets.gold }}</span>
      <span class="profit" @click="router.push({ path: ProfitDetailPageEnum.path })"
        >我的收益></span
      >
    </div>
  </section>
  <div class="price_img" v-if="activeGoldCard">
    <img src="/@/assets1/mine/vip/charge_price.png" alt="" />
  </div>
  <div class="list" v-if="activeGoldCard">
    <div
      class="item"
      v-for="(item, indx) in golds"
      :key="indx"
      :class="{ item_s: activeIndex === indx }"
      @click="activeIndex = indx"
    >
      <div class="aaa">
        <img src="/@/assets1/mine/vip/gold.png" alt="" />
        <span class="num" :class="{ num_s: activeIndex === indx }">{{ item.goldNum }}钻石</span>
      </div>
      <div class="bbb" :class="{ bbb_s: activeIndex === indx }"> 售价{{ item.price }}元</div>
    </div>
  </div>
  <div class="price_img" v-if="activeGoldCard">
    <img src="/@/assets1/mine/vip/charge_way.png" alt="" />
  </div>

  <main class="pay-container" v-if="activeGoldCard">
    <div class="p_item" v-for="pay in activeGoldCard.types" @click="changeSelectedPayMethod(pay)">
      <img :src="payMethodIcons[pay.payMent]" class="icon" />
      <span>{{ pay.name }}</span>
      <div class="check" :class="{ check_s: selectedPayMethod.payMent === pay.payMent }"></div>
    </div>
    <div class="p_item" @click="changeSelectedPayMethod(balancePayObj)">
      <img src="/@/assets1/mine/vip/ic_p_balance.png" class="icon" />
      <span>余额支付</span>
      <div
        class="check"
        :class="{ check_s: selectedPayMethod.payMent === balancePayObj.payMent }"
      ></div>
    </div>
  </main>
  <div class="tip" v-if="activeGoldCard"
    >温馨提示：每日充值额度库存有限，若充值失败请尝试其他额度或稍 后再试</div
  >
</template>

<script lang="ts">
  export default {
    name: 'Gold',
  }
</script>

<script lang="ts" setup>
  import { computed, onMounted, reactive, ref, watch } from 'vue'
  import { appStore } from '/@/store/modules/app'
  import { useFetchVipCardList } from '/@/apiFetchHooks/sys/tran'
  import { GoldVipList, PayType } from '/@/models/sys/tran'
  import { WithDrawPageEnum, ProfitDetailPageEnum } from '/@/enums/pageEnum'
  import ic_p_zfb from '/@/assets1/mine/vip/ic_p_zfb.png'
  import ic_p_wx from '/@/assets1/mine/vip/ic_p_wx.png'
  import ic_p_balance from '/@/assets1/mine/vip/ic_p_balance.png'
  import { useRouter } from 'vue-router'
  const router = useRouter()
  const userAssets = computed(() => appStore.getUserAssets)
  const { data } = useFetchVipCardList()
  const activeIndex = ref(0)
  const golds = computed(() => data.value?.goldVipList ?? [])
  const activeGoldCard = computed(() => golds.value[activeIndex.value])
  const paytitle = ref('')
  const balancePayObj = reactive<PayType>({
    name: '余额',
    payMent: '1000',
    type: 'fixedYu',
  })
  const payMethodIcons = reactive({
    '1000': ic_p_balance,
    '1001': ic_p_zfb,
    '1002': ic_p_wx,
    '1003': ic_p_balance,
  })
  const selectedPayMethod = ref<PayType>(balancePayObj)

  const emits = defineEmits<{
    (event: 'selectedGold', gold: GoldVipList): void
    (event: 'selectedPayMedhod', way: PayType): void
    (event: 'paytitle', title: string): void
  }>()

  watch(
    activeGoldCard,
    (v) => {
      if (v) {
        emits('selectedGold', v)
        if (v.types.length) {
          changeSelectedPayMethod(v.types[0])
        } else {
          changeSelectedPayMethod(balancePayObj)
        }
      }
    },
    {
      deep: true,
    }
  )

  const changeSelectedPayMethod = (pay: PayType) => {
    selectedPayMethod.value = pay
    if (
      pay.payMent === '1000' &&
      (userAssets.value.bala === 0 || userAssets.value.bala < activeGoldCard.value.price)
    ) {
      paytitle.value = '余额不足'
    } else {
      paytitle.value = '充值¥' + activeGoldCard.value.price
    }
    emits('selectedPayMedhod', pay)
    emits('paytitle', paytitle.value)
  }

  onMounted(() => {
    appStore.fetchUserAssetsInfo()
    emits('selectedPayMedhod', balancePayObj)
    emits('paytitle', paytitle.value)
    emits('selectedGold', activeGoldCard.value)
  })
</script>

<style lang="less" scoped>
  section {
    width: 94%;
    height: 125px;
    background: url('/@/assets1/mine/vip/balance_bg.png') no-repeat;
    background-size: 100% 100%;
    margin: 0 auto;
    margin-top: 15px;
    padding: 15px 0;

    .title {
      display: block;
      color: #000;
      text-align: left;
      margin-left: 3%;
      font-size: 16px;
      text-align: left;
      font-weight: medium;
    }

    .xxx {
      width: 92%;
      height: 36px;
      margin: 0 auto;
      margin-top: 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;

      .ttt {
        display: block;
        text-align: left;
        font-size: 23px;
        font-weight: bold;
        margin-top: 5px;
      }

      .b {
        position: absolute;
        left: calc(3% + 10px);
        text-align: left;
        height: 36px;
        line-height: 36px;
        font-size: 36px;
        font-weight: bold;
      }

      .with_draw {
        width: 76px;
        height: 34px;
        background-color: black;
        color: white;
        border-radius: 17px;
        font-size: 16px;
        line-height: 34px;

        img {
          width: 100%;
          height: 100%;
        }
      }
    }

    .yyy {
      width: 92%;
      margin: 0 auto;
      margin-top: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;

      .gold_title {
        font-size: 14px;
        color: #000000;
      }

      .pppp {
        position: absolute;
        left: 65px;
        text-align: left;
        font-size: 18px;
        color: #000000;
        font-weight: bold;
      }

      .profit {
        font-size: 16px;
        color: black;
      }
    }
  }

  .price_img {
    width: 133px;
    height: 17px;
    margin: 0 auto;
    margin-top: 15px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .list {
    display: grid;
    width: 94%;
    margin: 0 auto;
    padding-top: 20px;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 10px;

    .item {
      height: 90px;
      position: relative;
      color: white;
      background: url('/@/assets1/mine/vip/gold_n.png') no-repeat;
      background-size: 100% 100%;

      .aaa {
        margin-top: 15px;
        width: 100%;
        overflow: hidden;
        height: 30px;
        display: flex;
        justify-content: center;
        align-items: center;

        img {
          width: 20px;
          height: 20px;
        }

        .num {
          display: block;
          font-size: 17px;
          text-align: left;
          // font-weight: bold;
          background: none;
          color: white;
          opacity: 0.8;
        }
      }

      .bbb {
        position: absolute;
        left: 0;
        width: 100%;
        bottom: 0;
        height: 30px;
        line-height: 30px;
        font-size: 15px;
        font-weight: medium;
        opacity: 0.8;
      }
    }

    .item_s {
      background: url('/@/assets1/mine/vip/gold_y.png') no-repeat;
      background-size: 100% 100%;
    }
  }

  .pay-container {
    width: 94%;
    margin: 0 auto;
    height: 160px;
    margin: 0 auto;
    padding: 10px 0;
    background: #2f1144;
    border-radius: 10px;
    margin-top: 20px;

    .p_item {
      width: 94%;
      margin: 0 auto;
      height: 44px;
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      position: relative;

      .icon {
        width: 44px;
        height: 44px;
      }

      span {
        color: white;
        display: block;
        margin-left: 15px;
        font-weight: medium;
        font-size: 16px;
      }

      .check {
        width: 26px;
        height: 26px;
        position: absolute;
        right: 5px;
        top: 9px;
        background: url('/@/assets1/mine/vip/ic_p_select_normal.png') no-repeat;
        background-size: 100% 100%;
      }

      .check_s {
        background: url('/@/assets1/mine/vip/ic_p_selected.png') no-repeat;
        background-size: 100% 100%;
      }
    }
  }

  .tip {
    width: 94%;
    margin: 0 auto;
    margin-top: 10px;
    text-align: left;
    opacity: 0.6;
    font-size: 11px;
    color: white;
    padding-bottom: 10vh;
  }
</style>
