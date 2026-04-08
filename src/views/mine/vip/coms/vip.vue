<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-08-17 14:14:46
 * @LastEditors: zi_qi
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/vip/coms/vip.vue
-->
<template>
  <section class="vipCards" v-if="activeVipCard">
    <div class="item" @click="select_card_action(idx)" v-for="(item, idx) in cards">
      <div class="card_img" v-if="item.isActivity">
        <Image :src="item.activityImg1 ? domain + item.activityImg1 : ''" width="480" />
      </div>
      <img :src="cards_images[item.cardType]" class="card_img" v-else />
      <div class="p-container">
        <span
          class="disp"
          :class="{
            q_color: item.cardType === VipCardTypeEnum.Quater,
            m_color: item.cardType === VipCardTypeEnum.Moon,
          }"
          >¥{{ item.disPrice }}</span
        >
        <span class="p">原价{{ item.price }}元</span>
      </div>
      <div class="time" v-if="item.expiredTime">
        <span>限时折扣</span>
        <CountDown :time="item.expiredTime">
          <template #default="timeData">
            <span class="block">
              <TimeNum :t="timeData.hours + timeData.days * 24" />
            </span>
            <span class="colon">时</span>
            <span class="block">
              <TimeNum :t="timeData.minutes" />
            </span>
            <span class="colon">分</span>
            <span class="block">
              <TimeNum :t="timeData.seconds" />
            </span>
            <span class="colon">秒</span>
          </template>
        </CountDown>
      </div>
    </div>
  </section>
  <Popup
    v-model:show="showPayPop"
    position="bottom"
    closeOnClickOverlay
    :style="{ height: '350px', overflow: 'hidden', backgroundColor: '#14151D' }"
    :round="true"
    v-if="activeVipCard"
    teleport="#app"
  >
    <main class="pay-container">
      <p>请选择充值方式</p>
      <div
        class="ppp_item"
        v-for="pay in activeVipCard.types"
        @click="changeSelectedPayMethod(pay)"
      >
        <img :src="payMethodIcons[pay.payMent]" class="icon" />
        <span>{{ pay.name }}</span>
        <div class="check" :class="{ check_s: selectedPayMethod.payMent === pay.payMent }"></div>
      </div>
      <div class="ppp_item" @click="changeSelectedPayMethod(balancePayObj)">
        <img src="/@/assets1/mine/vip/ic_p_balance.png" class="icon" />
        <span>余额支付</span>
        <div
          class="check"
          :class="{ check_s: selectedPayMethod.payMent === balancePayObj.payMent }"
        ></div>
      </div>
    </main>
    <div class="ok" @click="payAction">{{ paytitle }}</div>
    <div class="close" @click="showPayPop = false">
      <img src="/@/assets1/mine/vip/close.png" alt="" />
    </div>
  </Popup>
</template>

<script lang="ts">
  export default {
    name: 'Vip',
  }
</script>

<script lang="ts" setup>
  import { CountDown, Popup, Toast, NoticeBar } from 'vant'
  import TimeNum from './TimeNum.vue'
  import { computed, onMounted, reactive, ref, watch } from 'vue'
  import { appStore } from '/@/store/modules/app'
  import { useFetchVipCardList, VipNoticeItem } from '/@/apiFetchHooks/sys/tran'
  import { PayType, VipCardList } from '/@/models/sys/tran'
  import { VipCardTypeEnum } from '/@/enums/tran'
  import { useFetchGetPayUrl } from '/@/apiFetchHooks/sys/tran'
  import ic_p_zfb from '/@/assets1/mine/vip/ic_p_zfb.png'
  import ic_p_wx from '/@/assets1/mine/vip/ic_p_wx.png'
  import ic_p_balance from '/@/assets1/mine/vip/ic_p_balance.png'
  import { Image } from '/@/components/Image'
  import m from '/@/assets1/mine/vip/month.png'
  import q from '/@/assets1/mine/vip/quater.png'
  import y from '/@/assets1/mine/vip/year.png'
  import f from '/@/assets1/mine/vip/forever.png'
  import { PayActionParams } from '/@/models/sys/tran'
  const { data: payUrl, run: getPayUrlRun, loading: getPayUrlIsLoading } = useFetchGetPayUrl()
  const userInfo = computed(() => appStore.getUserInfoState)
  const domain = computed(() => userInfo.value.imgDomain)
  const userAssets = computed(() => appStore.getUserAssets)
  const { data } = useFetchVipCardList()
  const activeIndex = ref(0)
  const cards = computed(() => data.value?.vipCardList ?? [])
  const activeVipCard = computed(() => cards.value[activeIndex.value])

  const cards_images = reactive<any>({
    3: m,
    4: q,
    5: y,
    6: f,
  })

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

  const showPayPop = ref(false)
  const selectedPayMethod = ref<PayType>(balancePayObj)
  watch(
    activeVipCard,
    (v) => {
      if (v) {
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

  const paytitle = ref('')
  const changeSelectedPayMethod = (pay: PayType) => {
    selectedPayMethod.value = pay
    if (
      pay.payMent === '1000' &&
      (userAssets.value.bala === 0 || userAssets.value.bala < activeVipCard.value.disPrice)
    ) {
      paytitle.value = '余额不足'
    } else {
      paytitle.value = '充值¥' + activeVipCard.value.disPrice
    }
  }

  function select_card_action(index: number) {
    showPayPop.value = true
    activeIndex.value = index
  }

  const openedWin = ref()
  const openUrl = ref('')

  const openWindow = () => {
    if (!openUrl.value) return
    // @ts-ignore
    window.location = openUrl.value
  }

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

  const payAction = async () => {
    const o = {
      '1000': 0,
      '1001': 1,
      '1002': 2,
      '1003': 3,
    }
    if (paytitle.value === '余额不足') {
      Toast.fail('余额不足!')
      return
    }

    if (getPayUrlIsLoading.value) {
      return
    }

    Toast.loading({
      message: '请求中...',
      forbidClick: true,
      duration: 0,
    })

    const params: PayActionParams = {
      deviceId: appStore.getDeviceId,
      money: activeVipCard!.value.disPrice,
      rechType: o[selectedPayMethod.value.payMent],
      purType: 2,
      targetId: activeVipCard.value.cardId,
    }

    const r = await getPayUrlRun(params)
    Toast.clear()
    if (!r && params.rechType === 0) {
      Toast.success({
        message: '恭喜您,支付成功~',
      })
      appStore.updateUserBaseInfo()
      return
    }

    if (r && params.rechType !== 0 && r.url) {
      openUrl.value = r.url
    } else {
      Toast.fail({
        message: '下单失败,请稍后再试',
      })
    }
  }
</script>

<style lang="less" scoped>
  .vipCards {
    width: 94%;
    margin: 0 auto;

    .item {
      height: 160px;
      margin: 0 auto;
      width: 100%;
      margin-bottom: 15px;
      position: relative;

      .card_img {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
      }

      .p-container {
        position: absolute;
        right: 30px;
        height: 31px;
        top: 22px;
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: right;

        .disp {
          font-size: 26px;
          font-weight: bold;
          color: #fabc8a;
          margin-right: 5px;
        }

        .q_color {
          color: #b65e04;
        }

        .m_color {
          color: #ba226e;
        }

        .p {
          font-size: 13px;
          // margin-top: 5px;
          text-decoration: line-through;
          color: white;
          opacity: 0.6;
        }
      }

      .time {
        background: #ff0505;
        border-radius: 10px 0 10px 0;
        position: absolute;
        left: 0;
        top: -10px;
        height: 25pxx;
        padding: 0 5px;
        display: flex;
        align-items: center;

        span {
          font-size: 11px;
          color: #ffffff;
        }
      }
    }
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
    background-image: linear-gradient(90deg, #f8d9b2 4%, #e1b67e 100%);
    border: 1px solid #e5bc87;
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
