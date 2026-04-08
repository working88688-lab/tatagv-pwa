<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-03-04 14:44:08
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/spread/index.vue
-->

<script lang="ts">
import { MineSpreadPageEnum } from '/@/enums/pageEnum'

export default {
  name: MineSpreadPageEnum.name,
}
</script>

<script setup lang="ts">
import { HeaderTab } from '/@/components/HeaderTab'
import Page from '/@/layouts/page/'
import { shareUserList } from '/@/apiFetchHooks/sys/account'
import { PullRefreshList } from '/@/components/PullRefreshList'
import { onMounted, ref } from 'vue'
import Image from '/@/components/Pic/index.vue'
import { timeDate } from '/@/utils/time'
import Moment from 'moment'
import { Popup, DatetimePicker } from 'vant'
Moment.locale('zh-cn')
const now = ref<any>(new Date())
const minDate = ref(new Date(2021, 0, 1))
const maxDate = ref(new Date(2030, 11, 1))

const currentDate = ref<any>(undefined)
const { ...config } = shareUserList(currentDate.value)
const dateFmt = (val: any) => {
  return Moment(val).format('YYYY-MM-DD')
}

const showFilter = ref(false)
onMounted(() => {
  config.run()
})

const set_Date = (data: any) => {
  currentDate.value = dateFmt(data)
  showFilter.value = false
  config.refresh()
}

const cancel_Date = () => {
  showFilter.value = false
  currentDate.value = undefined
  config.refresh()
}


</script>

<template>
  <Page :loading="false">
    <HeaderTab title="我的推广">
      <button class="filter" @click="showFilter = true">{{ currentDate == undefined ? '筛选' :
        dateFmt(currentDate)
      }}
        <img src="/@/assets1/mine/vip/profit_date.png" /></button>

    </HeaderTab>
    <div class="list_box">
      <div class="info_box">
        <PullRefreshList :config="config">
          <div class="item" v-for="share in config.dataList.value" :key="share.userId">
            <div class="logo">
              <Image :src="share.logo ? config.data.value?.domain + share.logo : ''" :is-avatar="true" />
            </div>
            <div class="nick">{{ share.nickName }}</div>
            <div class="time">{{ timeDate(share.createdAt) }}</div>
          </div>
        </PullRefreshList>
      </div>
    </div>
  </Page>

  <Popup v-model:show="showFilter" teleport="body" position="bottom" :round="true"
    :style="{ height: '45%', overflow: 'hidden' }">
    <DatetimePicker v-model="now" type="year-month" title="选择年月" cancel-button-text="重置" :min-date="minDate"
      :max-date="maxDate" :style="{ height: '100%' }" @confirm="set_Date" @cancel="cancel_Date" />
  </Popup>
</template>

<style lang="less" scoped>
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

.list_box {
  width: 94%;
  margin: 0 auto;

  .info_box {
    .item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 20px;

      .logo {
        width: 60px;
        height: 60px;

        &>div {
          width: 100%;
          height: 100%;
        }
      }

      .nick {
        font-family: PingFangSC-Semibold;
        font-size: 16px;
        color: white;
        flex: 1;
        text-align: left;
        margin-left: 10px;
      }

      .time {
        opacity: 0.5;
        font-family: PingFangSC-Medium;
        font-size: 14px;
        color: #9E9CAB;
        letter-spacing: 0;
      }
    }
  }
}
</style>
