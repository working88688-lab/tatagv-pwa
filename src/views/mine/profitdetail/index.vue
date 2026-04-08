<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-25 15:53:33
 * @LastEditTime: 2023-03-03 15:27:15
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/profitdetail/index.vue
-->
<template>
  <Page class="view" :loading="false">
    <section>
      <button class="button" @click="router.go(-1)">
        <Icon name="arrow-left" size="22" color="#fff" />
      </button>
      <button v-if="modelActive == 0" class="filter" @click="video_filter_show = true">{{ video_date == undefined ? '筛选' :
        dateFmt(video_date)
      }}
        <img src="/@/assets1/mine/vip/profit_date.png" /></button>

      <button v-else class="filter" @click="spread_filter_show = true">{{ spread_date == undefined ? '筛选' :
        dateFmt(spread_date)
      }}
        <img src="/@/assets1/mine/vip/profit_date.png" /></button>

      <Tabs class="profit-tabs" animated lazy-render sticky v-model:active="modelActive" swipeable>
        <Tab title="视频收益">
          <VideosProfit :profitData="incomeData" :date="video_date" v-if="checkIsRender(0)" />
        </Tab>

        <Tab title="推广收益">
          <SpreadProfit v-if="checkIsRender(1) && incomeData" :profit-data="incomeData" :date="spread_date" />
        </Tab>
      </Tabs>
    </section>
  </Page>

  <Popup v-model:show="video_filter_show" teleport="body" position="bottom" :round="true"
    :style="{ height: '45%', overflow: 'hidden' }">
    <DatetimePicker v-model="now" type="year-month" title="选择年月" cancel-button-text="重置" :min-date="minDate"
      :max-date="maxDate" :style="{ height: '100%' }" @confirm="setDate" @cancel="cancelDate" />
  </Popup>

  <Popup v-model:show="spread_filter_show" teleport="body" position="bottom" :round="true"
    :style="{ height: '45%', overflow: 'hidden' }">
    <DatetimePicker v-model="now" type="year-month" title="选择年月" cancel-button-text="重置" :min-date="minDate"
      :max-date="maxDate" :style="{ height: '100%' }" @confirm="set_spread_Date" @cancel="cancel_spread_Date" />
  </Popup>
</template>

<script lang="ts">
import { ProfitDetailPageEnum } from '/@/enums/pageEnum'
import { incomeStat } from '/@/apiFetchHooks/sys/tran'
import VideosProfit from './coms/videosprofit.vue'
import SpreadProfit from './coms/spreadprofit.vue'
import { useRouter } from 'vue-router';
export default {
  name: ProfitDetailPageEnum.name,
}
</script>

<script lang="ts" setup>
import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps';
import { Popup, DatetimePicker } from 'vant'
import { Tab, Tabs, Icon } from 'vant'
import { onMounted, ref } from 'vue'
import Moment from 'moment'
import Page from '/@/layouts/page'
Moment.locale('zh-cn')
const { modelActive, checkIsRender } = useVanTabsProps(0)
const video_filter_show = ref(false)
const spread_filter_show = ref(false)
const now = ref<any>(new Date())
const minDate = ref(new Date(2021, 0, 1))
const maxDate = ref(new Date(2030, 11, 1))
const video_date = ref<any>(undefined)

const spread_date = ref<any>(undefined)
const router = useRouter()
const setDate = (data: any) => {
  video_date.value = dateFmt(data)
  video_filter_show.value = false
}

const cancelDate = () => {
  video_filter_show.value = false
  video_date.value = undefined
}


const set_spread_Date = (data: any) => {
  spread_date.value = dateFmt(data)
  spread_filter_show.value = false
}

const cancel_spread_Date = () => {
  spread_filter_show.value = false
  spread_date.value = undefined
}

const dateFmt = (val: any) => {
  return Moment(val).format('YYYY-MM-DD')
}


const incomeData = ref<any>({})
const getProfitData = async () => {
  const data = await incomeStat()
  incomeData.value = data
}

onMounted(() => {
  getProfitData()
})
</script>

<style lang="less" scoped>
.view {
  section {
    position: relative;
    height: 44px;

    .button {
      z-index: 100;
      position: fixed;
      left: 15px;
      top: 12px;
      outline: none;
      display: flex;
      align-items: center;
      left: 0;
      background: none;
      border: none;
    }

    .filter {
      z-index: 100;
      position: fixed;
      right: 5px;
      top: 12px;
      display: flex;
      align-items: center;
      color: white;
      background: none;
      border: none;
      outline: none;
      font-size: 13px;

      img {
        margin-left: 3px;
        width: 15px;
        height: 15px;
      }
    }


    .profit-tabs {

      :deep(.van-tabs__wrap) {
        height: 44px !important;
        overflow: hidden !important;

        .van-tabs__nav {
          margin: 0 auto;
          background: none;
          width: 50% !important;
          height: 44px !important;
          padding: 0 25%;
          justify-content: space-between !important;

          .van-tab {
            width: 60px;
            height: 44px !important;
            line-height: 44px;
            font-size: 18px !important;
            color: rgba(255, 255, 255, 0.6);
            font-weight: medium;
          }

          .van-tab--active {
            font-weight: bold !important;
            color: white;
          }

          .van-tabs__line {
            display: none;
          }
        }
      }

      :deep(.van-tabs__content) {
        margin-top: 0 !important;
      }
    }

  }
}
</style>
