<!--
 * @Author: lichunfeng
 * @FilePath: /bls/src/views/account/wallet/income.vue
 * @Date: 2021-11-04 18:17:30
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-05-19 19:21:24
 * @Description: 社区
-->
<template>
  <Page :loading="loading" class="pageDom">
    <header>
      <button class="back" @click="back">
        <Icon name="arrow-left" size="18" />
      </button>
      <p class="title" :style="{ fontSize: size18 }">我的收益</p>
      <button class="filter" @click="filterShow = true"
        >筛选<img src="/@/assets/ic_mine_profit_selcet.png" :style="{ width: size14 }"
      /></button>
    </header>
    <section>
      <Tabs
        class="tabs"
        v-model:active="modelActive"
        sticky
        swipeable
        animated
        lazyRender
        background="#fff"
        title-inactive-color="#444"
        title-active-color="#FAE252"
        line-height="0"
      >
        <Tab title="" class="tabTitle">
          <div class="pt" v-if="checkIsRender(0)">
            <div class="msg">
              <div class="money">
                <div class="item">
                  <div class="title">今日收益（钻石）</div>
                  <span :style="{ fontSize: size18 }">{{
                    numtoFixed(incomeData.todayIncome)
                  }}</span>
                </div>
                <div class="line"></div>
                <div class="item">
                  <div class="title">总收益（钻石）</div>
                  <span :style="{ fontSize: size18 }">{{
                    numtoFixed(incomeData.totalIncome)
                  }}</span>
                </div>
              </div>
              <div class="tip" :style="{ fontSize: size12 }"
                ><img src="/@/assets/ic_mine_profit_ts.png" :style="{ width: size12 }" />
                你当前等级为<span>{{ incomeData.grade }}级</span>，分成比例为<span
                  >{{ incomeData.promRatio * 100 }}%</span
                ></div
              >
            </div>
            <IncomeTabs :date="currentDate" />
          </div>
        </Tab>
        <!-- <Tab title="推广收益" class="tabTitle">
          <div class="pt" v-if="checkIsRender(1)">
            <div class="msg">
              <div class="money">
                <div class="item">
                  <div class="title">今日会员抽成（¥）</div>
                  <span :style="{ fontSize: size18 }">{{
                      incomeData.todayPromoteBalanceTotal
                  }}</span>
                </div>
                <div class="line"></div>
                <div class="item">
                  <div class="title">总会员抽成（¥）</div>
                  <span :style="{ fontSize: size18 }">{{ incomeData.promoteBalanceTotal }}</span>
                </div>
              </div>
              <div class="money">
                <div class="item">
                  <div class="title">今日钻石抽成（钻石）</div>
                  <span :style="{ fontSize: size18 }">{{ incomeData.todayPromoteGoldTotal }}</span>
                </div>
                <div class="line"></div>
                <div class="item">
                  <div class="title">总钻石抽成（钻石）</div>
                  <span :style="{ fontSize: size18 }">{{ incomeData.promoteGoldTotal }}</span>
                </div>
              </div>
              <div class="tip" :style="{ fontSize: size12 }"><img src="/@/assets/ic_mine_profit_ts.png"
                  :style="{ width: size12 }" />
                你的推广分成比例为<span>{{ incomeData.proxyRatio }}%</span></div>
            </div>
            <div class="tgTitle">收益明细</div>
            <TgIncomeList :date="currentDate" />
          </div>
        </Tab> -->
      </Tabs>
    </section>
  </Page>
  <Popup
    v-model:show="filterShow"
    teleport="body"
    position="bottom"
    :round="true"
    :style="{ height: '45%', overflow: 'hidden' }"
  >
    <DatetimePicker
      v-model="now"
      type="year-month"
      title="选择年月"
      cancel-button-text="重置"
      :min-date="minDate"
      :max-date="maxDate"
      :style="{ height: '100%' }"
      @confirm="setDate"
      @cancel="cancelDate"
    />
  </Popup>
</template>

<script lang="ts">
  import { UserWalletIncomePageEnum } from '/@/enums/pageEnum'
  export default {
    name: UserWalletIncomePageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { ref, computed, onMounted } from 'vue'
  import { Icon, Tab, Tabs, Popup, DatetimePicker } from 'vant'
  import { incomeStat } from '/@/apiFetchHooks/sys/tran'
  import Page from '/@/layouts/page'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'
  import { numtoFixed } from '/@/utils/toFixed'
  import IncomeTabs from './coms/IncomeTabs.vue'
  import TgIncomeList from './coms/TgIncomeList.vue'
  import { useRouter } from 'vue-router'
  import Moment from 'moment'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'

  const { modelActive, checkIsRender } = useVanTabsProps(0)

  Moment.locale('zh-cn')

  const size18 = computed(() => useAdaptPx(18))
  const size14 = computed(() => useAdaptPx(14))
  const size12 = computed(() => useAdaptPx(12))

  const router = useRouter()

  const loading = ref(false)
  const filterShow = ref(false)
  const currentDate = ref<any>(undefined)
  const now = ref<any>(new Date())
  const minDate = ref(new Date(2021, 0, 1))
  const maxDate = ref(new Date(2030, 11, 1))
  const incomeData = ref<any>({})

  const getData = async () => {
    loading.value = true
    const data = await incomeStat()
    loading.value = false
    incomeData.value = data
  }

  const setDate = (data: any) => {
    currentDate.value = data
    filterShow.value = false
  }

  const cancelDate = () => {
    currentDate.value = undefined
    filterShow.value = false
  }

  const back = () => {
    router.back()
  }

  onMounted(() => {
    getData()
  })
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  img {
    display: block;
  }

  .pageDom {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;

    button {
      background: none;
      border: none;
      outline: none;
    }

    header {
      width: 100%;
      height: 50px;
      padding: 0 5%;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      background: #fff;
      position: relative;

      .title {
        font-family: PingFangSC-Medium;
        color: #333;
      }

      .back {
        position: absolute;
        left: 15px;
      }

      .filter {
        position: absolute;
        right: 15px;
        display: flex;
        align-items: center;
      }
    }

    section {
      width: 100%;
      max-height: calc(100% - 50px);
      // padding: 10px 0.16rem 50px 0.16rem;
      flex: 1;
      overflow: auto;
      background: #f8f8f8;

      .pt {
        width: 100%;

        .msg {
          width: 100%;
          padding: 15px;
          margin-bottom: 15px;
          background: #fff;

          .money {
            width: 100%;
            display: flex;
            justify-content: space-around;
            margin-bottom: 15px;

            .item {
              display: flex;
              flex-direction: column;
              align-items: center;

              span {
                color: #333;
                margin-top: 10px;
              }
            }

            .line {
              width: 1px;
              height: 60px;
              background: #f4f4f4;
            }
          }

          .tip {
            display: flex;
            align-items: center;
            color: #999;
            // justify-content: center;

            img {
              margin-right: 2px;
              margin-left: 10px;
            }

            span {
              color: #ffa32b;
            }
          }
        }

        .tgTitle {
          margin-left: 16px;
          margin-bottom: 15px;
        }
      }
    }
  }
</style>
