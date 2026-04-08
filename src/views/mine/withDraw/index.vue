<!--
 * @Author: wangdazhuang
 * @Date: 2023-02-06 19:31:24
 * @LastEditTime: 2023-03-02 15:36:59
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/withDraw/index.vue
-->
<script lang="ts">
import { WithDrawPageEnum } from '/@/enums/pageEnum'
export default {
  name: WithDrawPageEnum.name,
}
</script>

<script setup lang="ts">
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import {
  WalletWithdrawReq,
  withdrawConfig,
  WithdrawParams,
  ConfigItem,
} from '/@/apiFetchHooks/sys/tran'
import { computed, onMounted, reactive, watch } from 'vue'
import { appStore } from '/@/store/modules/app'
import { Tab, Tabs, Field, Toast } from 'vant'
import { ref } from 'vue'
import b_n from '/@/assets1/mine/withdraw/bank_n.png'
import b_s from '/@/assets1/mine/withdraw/bank_s.png'
import ali_n from '/@/assets1/mine/withdraw/ali_n.png'
import ali_s from '/@/assets1/mine/withdraw/ali_s.png'

const gold = computed(() => appStore.getUserAssets.gold)
const bala = computed(() => appStore.getUserAssets.bala)
const balance = ref(0)
const { data, run } = withdrawConfig()
const { run: withdraw } = WalletWithdrawReq()
const active = ref(1)
const params = reactive<WithdrawParams>({} as WithdrawParams)
const nowConfig = ref<ConfigItem>({} as ConfigItem)

async function getConfig() {
  const data = await run()
  if (data?.data.length) {
    nowConfig.value = data.data[0]
    params.payType = data.data[0].payType
  }
}
function handleCheck(pay: ConfigItem) {
  nowConfig.value = pay
  params.payType = pay.payType
}
function accplacehodler(type: number) {
  switch (type) {
    case 1:
      return '支付宝'
    case 2:
      return '微信'
    case 3:
      return '银行卡'
  }
}

function initCardImg(type: number) {
  switch (type) {
    case 1:
      return { y: ali_s, n: ali_n }
    case 2:
      return { y: ali_s, n: ali_n }
    case 3:
      return { y: b_s, n: b_n }
  }
}

function all_action() {
  if (nowConfig.value.minQuota > balance.value) {
    params.money = 0
    Toast('余额不足,未达到最低提现条件')
  } else if (nowConfig.value.maxQuota < balance.value) {
    params.money = nowConfig.value.maxQuota
  } else {
    params.money = balance.value
  }
}
async function submit_Action() {
  if (!params.receiptName) {
    Toast('请输入真实姓名')
    return
  }
  if (!params.accountNo) {
    Toast('请输入账号')
    return
  }
  if (
    Number(params.money) < nowConfig.value.minQuota ||
    Number(params.money) > nowConfig.value.maxQuota
  ) {
    Toast('不在可提现范围内')
    return
  }
  Toast.loading({
    forbidClick: true,
    message: '申请中...',
    duration: 0
  })
  await withdraw(params)
  Toast.clear()
  Toast('申请成功')
  appStore.fetchUserAssetsInfo()
}
watch(
  () => active.value,
  (v) => {
    if (v === 1) {
      balance.value = bala.value
    } else {
      balance.value = gold.value
    }
    params.purType = v
  },
  {
    immediate: true,
  }
)
watch(
  [() => bala.value, () => gold.value],
  (v) => {
    if (active.value === 1) {
      balance.value = v[0]
    } else {
      balance.value = v[1]
    }
  },
  {
    immediate: true,
  }
)
onMounted(() => {
  getConfig()
})
</script>

<template>
  <Page :loading="false">
    <HeaderTab title="">
      <Tabs class="withdrawtabs" v-model:active="active" swipeable animated :lazy-render="true" background="none">
        <Tab title="人民币提现" :name="1"> </Tab>
        <Tab title="金币提现" :name="2"> </Tab>
      </Tabs>
    </HeaderTab>
    <div class="view">
      <div class="wayView">
        <div class="pay" v-for="pay in data?.data" @click="handleCheck(pay)">
          <img :src="
            nowConfig?.payType === pay.payType
              ? initCardImg(pay.payType)?.y
              : initCardImg(pay.payType)?.n
          " alt="" />
        </div>
      </div>
      <div class="item-title">姓名</div>
      <Field class="nameTextF" v-model="params.receiptName" placeholder="输入姓名" input-align="left"
        :rules="[{ required: true, message: '请输入姓名' }]" />
      <div class="line"></div>
      <div class="item-title"> {{ accplacehodler(nowConfig?.payType) }}账号</div>
      <Field class="accTextF" v-model="params.accountNo" input-align="left"
        :placeholder="`请输入${accplacehodler(nowConfig?.payType)}账号`" :rules="[{ required: true, message: '输入提现账号' }]" />

      <div class="line"></div>
      <div class="item-title">提现金额(收取{{
        active === 1 ? nowConfig.balaRate * 100 : nowConfig.goldRate * 100
      }}%手续费)</div>
      <div class="balance_View">
        <div class="tip">¥</div>
        <Field class="balaTextF" v-model="params.money" type="digit" placeholder="0" input-align="left" :center="true"
          :rules="[{ required: true, message: '输入提现金额' }]" />

        <div class="all" @click="all_action">全部提现</div>
      </div>
      <div class="line2"></div>

      <div class="bottomtip">
        <div>余额：<span>{{ balance }}</span></div>
        <div>满{{ nowConfig.minQuota }}可提现,最高额度{{ nowConfig.maxQuota }}</div>
      </div>
      <div class="tipContainer">
        <div>温馨提示：</div>
        <div class="tipxxx">1.请填写正确的支付宝账号及姓名，如资料错误可能导致提现失败.</div>
        <div class="tipxxx">2.提现到账时间为1-2个工作日，请留意银行卡账单状态.</div>
        <div class="tipxxx">3.你的个人资料将严格保密，不会用于第三方.</div>
      </div>
      <div class="ok" @click="submit_Action()">确认提现</div>
    </div>
  </Page>
</template>

<style lang="less">
.withdrawtabs {
  padding-top: 3px;

  .van-tabs__wrap {
    width: 60%;
    margin: 0 auto;

    .van-tabs__nav {
      margin: 0 auto;
      border: none;

      .van-tab {
        font-size: 16px;
        color: #A4A4B2;
      }

      .van-tab--active {
        color: white;
        font-weight: bold;
      }

      .van-tabs__line {
        display: none;
      }
    }
  }
}
</style>

<style lang="less" scoped>
.view {
  width: 94%;
  margin: 0 auto;
  margin-top: 15px;
  font-weight: medium;
  font-size: 16px;
  letter-spacing: 0;
  text-align: left;
  position: relative;

  .item-title {
    color: white;
    font-size: 16px;
    font-weight: bold;
  }

  .wayView {
    height: 74px;
    width: 100%;
    margin-bottom: 10px;
    display: grid;
    grid-template-columns: 154px 154px;
    grid-template-rows: 60px;
    grid-gap: 20px;

    .pay {
      img {
        width: 100%;
        height: 100%;
      }
    }
  }

  .nameTextF {
    display: inline-block;
    width: 100%;
    height: 40px;
    padding: 16px 0;
    font-weight: medium;
    font-size: 17px;
    color: #333;
    letter-spacing: 0;
    background: none;
  }

  .line {
    margin-top: 0px;
    width: 100%;
    margin-bottom: 24px;
    height: 1px;
    background: #292A31;
  }

  .accTextF {
    display: inline-block;
    width: 100%;
    height: 40px;
    padding: 16px 0;
    font-weight: medium;
    font-size: 17px;
    color: #333;
    letter-spacing: 0;
    background: none;
  }

  .balance_View {
    margin-top: 12px;
    width: 100%;
    height: 45px;
    display: flex;
    flex-direction: row;
    align-items: center;

    .tip {
      font-weight: medium;
      font-size: 18px;
      color: #666666;
      letter-spacing: 1px;
      display: flex;
      flex-direction: row;
      justify-content: center;
    }

    .balaTextF {
      height: 100%;
      margin-left: 3px;
      margin-right: 5px;
      font-weight: medium;
      font-size: 30px;
      color: #333;
      letter-spacing: 1.67px;
      padding-left: 5px;
      background: none;
    }

    .all {
      font-size: 14px;
      width: 100px;
      height: 30px;
      color: #EECA9B;
      margin-top: 6px;
      font-weight: bold;
    }
  }

  .line2 {
    margin-top: 0px;
    width: 100%;
    height: 1px;
    background: #292A31;
  }

  .bottomtip {
    opacity: 0.99;
    margin-top: 15px;
    font-size: 12px;
    color: #999;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    span {
      font-weight: bold;
      font-size: 15px;
      color: #EECA9B;
    }
  }

  .tipContainer {
    opacity: 0.99;
    font-size: 12px;
    color: white;
    text-align: left;
    width: 100%;
    height: 75px;
    margin: 0 auto;
    margin-top: 20px;

    .tipxxx {
      margin-top: 6px;
    }
  }

  .ok {
    position: fixed;
    left: 12px;
    right: 12px;
    height: 48px;
    bottom: 5vh;
    font-weight: medium;
    font-size: 16px;
    background-image: linear-gradient(90deg, #F8D9B2 4%, #E1B67E 100%);
    line-height: 48px;
    border-radius: 24px;
    text-align: center;
  }
}
</style>

<style lang="less">
.accTextF {
  display: inline-block;
  width: 100%;
  height: 40px;
  padding: 16px 0;
  font-weight: medium;
  font-size: 17px;
  letter-spacing: 0;
  background: none;

  .van-field__body {
    .van-field__control {
      color: white;
    }
  }

  &::after {
    display: none;
  }
}

.nameTextF {
  display: inline-block;
  width: 100%;
  height: 40px;
  padding: 16px 0;
  font-weight: medium;
  font-size: 17px;
  letter-spacing: 0;
  background: none;

  .van-field__body {
    .van-field__control {
      color: white;
    }
  }

  &::after {
    display: none;
  }
}

.balaTextF {
  height: 100%;
  margin-left: 3px;
  margin-right: 5px;
  font-weight: medium;
  font-size: 30px;
  letter-spacing: 1.67px;
  padding-left: 5px;
  background: none;

  .van-field__body {
    .van-field__control {
      color: white;
    }
  }

  &::after {
    display: none;
  }
}

:root {
  --van-field-placeholder-text-color: #999;
}
</style>

