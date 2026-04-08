<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/wallet/coms/Recharge.vue
 * @Date: 2021-11-25 11:48:26
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 15:31:56
 * @Description: 
-->
<script lang="ts">
import ic_p_zfb from '/@/assets1/mine/vip/ic_p_zfb.png'
import ic_p_wx from '/@/assets1/mine/vip/ic_p_wx.png'
import ic_p_balance from '/@/assets1/mine/vip/ic_p_balance.png'
import { computed, reactive, ref, watch } from 'vue'
import { appStore } from '/@/store/modules/app'
import { useFetchGetPayUrl, useFetchVipCardList } from '/@/apiFetchHooks/sys/tran'
import { PayActionParams, PayType } from '/@/models/sys/tran'
import { Toast, Popup } from 'vant'
export default {
  name: 'Recharge',
}
</script>

<script lang="ts" setup>
const { data } = useFetchVipCardList()
const userAssets = computed(() => appStore.getUserAssets)
const payMethodIcons = reactive({
  '1000': ic_p_balance,
  '1001': ic_p_zfb,
  '1002': ic_p_wx,
  '1003': ic_p_balance,
})

const balancePayObj = reactive<PayType>({
  name: '余额',
  payMent: '1000',
  type: 'fixedYu',
})

const selectedPayMethod = ref<PayType>(balancePayObj)

const activeIndex = ref(0)

const golds = computed(() => data.value?.goldVipList ?? [])

const activeGoldCard = computed(() => golds.value[activeIndex.value])
const paytitle = ref('')

const changeSelectedPayMethod = (pay: PayType) => {
  selectedPayMethod.value = pay
  if (pay.payMent === '1000' && (userAssets.value.bala === 0 || userAssets.value.bala < activeGoldCard.value.price)) {
    paytitle.value = '余额不足'
  } else {
    paytitle.value = '充值¥' + activeGoldCard.value.price
  }
}

const { data: payUrl, run: getPayUrlRun, loading: getPayUrlIsLoading } = useFetchGetPayUrl()

const showPayPop = ref(false)
const openedWin = ref()
const openUrl = ref('')
const payAction = async () => {
  const o = {
    '1000': 0,
    '1001': 1,
    '1002': 2,
    '1003': 3,
  }
  const params: PayActionParams = {
    deviceId: appStore.getDeviceId,
    money: activeGoldCard.value.price,
    rechType: o[selectedPayMethod.value.payMent],
    purType: 3,
    targetId: activeGoldCard.value.goldId,
  }

  const r = await getPayUrlRun(params)
  showPayPop.value = false
  if (!r && params.rechType === 0) {
    Toast('恭喜您,支付成功~')
    appStore.updateUserBaseInfo()
    appStore.fetchUserAssetsInfo()
    return
  }

  if (r && params.rechType !== 0 && r.url) {
    openUrl.value = r.url
  } else {
    Toast('下单失败,请稍后再试')
  }
}
const openWindow = () => {
  if (!openUrl.value) return
  // @ts-ignore
  window.location = openUrl.value
}

watch(
  activeGoldCard,
  (v) => {
    if (v.types.length) {
      changeSelectedPayMethod(v.types[0])
    } else {
      changeSelectedPayMethod(balancePayObj)
    }
  },
  {
    deep: true,
  }
)

watch(
  () => openUrl.value,
  (url) => {
    if (url) {
      openWindow()
    } else {
      openedWin.value?.close()
    }
  },
  {
    deep: true,
  }
)

function select_card_action(index: number) {
  showPayPop.value = true
  activeIndex.value = index;
}

</script>

<template>
  <main v-if="activeGoldCard">
    <h5>请选择充值金额</h5>
    <section class="golds">
      <div class="item" v-for="(item, index) in golds " @click="select_card_action(index)">
        <span class="g">{{ item.goldNum }}金币</span>
        <img src="/@/assets1/mine/wallet/gold_icon.png" alt="">
        <span class="p">¥{{ item.price }}元</span>
      </div>
    </section>
    <p class="tip"> 温馨提示：每日充值额度库存有限，若充值失败请尝试其他额度或稍后再试 </p>
  </main>

  <Popup v-model:show="showPayPop" position="bottom" closeOnClickOverlay
    :style="{ height: '350px', overflow: 'hidden', backgroundColor: '#14151D', }" :round="true" v-if="activeGoldCard"
    teleport="#app">
    <main class="pay-container">
      <p>请选择充值方式</p>
      <div class="ppp_item" v-for="pay in activeGoldCard.types" @click="changeSelectedPayMethod(pay)">
        <img :src="payMethodIcons[pay.payMent]" class="icon">
        <span>{{ pay.name }}</span>
        <div class="check" :class="{ check_s: selectedPayMethod.payMent === pay.payMent }"></div>
      </div>
      <div class="ppp_item" @click="changeSelectedPayMethod(balancePayObj)">
        <img src="/@/assets1/mine/vip/ic_p_balance.png" class="icon">
        <span>余额支付</span>
        <div class="check" :class="{ check_s: selectedPayMethod.payMent === balancePayObj.payMent }"></div>
      </div>
    </main>
    <div class="ok" @click="payAction">{{ paytitle }}</div>
    <div class="close" @click="showPayPop = false">
      <img src="/@/assets1/mine/vip/close.png" alt="">
    </div>
  </Popup>
</template>

<style lang="less" scoped>
h5 {
  text-align: left;
  font-weight: medium;
  color: white;
  font-size: 16px;
  margin-left: 3%;
  margin-top: 20px;
}

.golds {
  width: 94%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-column-gap: 12px;
  grid-row-gap: 16px;

  .item {
    background: #181A2A;
    border: 1px solid #E5BC87;
    border-radius: 10px;
    height: 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;

    span {
      display: block;
    }

    .g {
      font-size: 20px;
      color: #FFD753;
      font-weight: medium;
      margin-top: 18px;
    }

    img {
      width: 42px;
      height: 42px;
    }

    .p {
      margin-bottom: 12px;
      font-size: 18px;
      color: white;
    }
  }
}

.tip {
  width: 94%;
  margin: 0 auto;
  margin-top: 15px;
  font-size: 11px;
  color: white;
  text-align: left;
}



.pay-container {
  width: 100%;
  margin: 0 auto;
  position: relative;

  p {
    font-weight: medium;
    font-size: 20px;
    color: white;
    margin-bottom: 20px;
  }

  .ppp_item {
    width: 94%;
    margin: 0 auto;
    height: 60px;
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
      width: 15px;
      height: 14px;
      position: absolute;
      right: 5px;
      top: 23px;
      background: url('/@/assets1/mine/vip/ic_p_select_normal.png') no-repeat;
      background-size: 100% 100%;
    }

    .check_s {
      background: url('/@/assets1/mine/vip/ic_p_selected.png') no-repeat;
      background-size: 100% 100%;
    }
  }
}

.ok {
  position: absolute;
  width: 94%;
  left: 3%;
  bottom: 3vh;
  height: 48px;
  background-image: linear-gradient(90deg, #F8D9B2 4%, #E1B67E 100%);
  border: 1px solid #E5BC87;
  border-radius: 24px;
  line-height: 48px;
  font-size: 18px;
  font-weight: medium;
}

.close {
  position: absolute;
  right: 5%;
  top: 22px;
  height: 20px;
  width: 20px;

  img {
    width: 100%;
    height: 100%;
  }
}
</style>
