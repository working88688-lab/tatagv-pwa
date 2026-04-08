<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-09 16:04:24
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/profitdetail/coms/spreadprofit.vue
-->

<template>
  <section>
    <div class="title-container">
      <span>今日会员抽成（¥）</span>
      <span>总会员抽成（¥）</span>
    </div>
    <div class="content-container">
      <span>{{ props.profitData?.todayPromoteBalanceTotal ?? 0 }}</span>
      <span>{{ props.profitData?.promoteBalanceTotal ?? 0 }}</span>
    </div>

    <div class="title-container">
      <span>今日金币抽成（金币）</span>
      <span>总金币抽成（金币）</span>
    </div>
    <div class="content-container">
      <span>{{ props.profitData?.todayPromoteGoldTotal ?? 0 }}</span>
      <span>{{ props.profitData?.promoteGoldTotal ?? 0 }}</span>
    </div>

    <div class="bbbbb">
      <img src="/@/assets1/mine/vip/profit_light.png" alt="">
      <span>您当前的等级为</span>
      <span class="ggg">{{ props.profitData?.grade ?? 0 }}级</span>
      <span>，分成比例为</span>
      <span class="ppp">{{ props.profitData?.proxyRatio ?? 0 }}%</span>
    </div>

    <div class="line1"></div>
    <div class="line2"></div>
  </section>
  <p>收益明细</p>
  <PullRefresh v-model="refreshing" @refresh="onRefresh">
    <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getData" class="container">
      <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/ic_none.png"
        style="width: 120px; margin-top: 80px" />
      <div class="list" v-else>
        <div class="item" v-for="item in listData" :key="item.name">
          <img src="/@/assets1/mine/vip/profit_icon.png" alt="">
          <div class="rrr">
            <div class="ttt">
              <span class="name">{{ item.title }}</span>
              <span class="ppp">{{ item.mark == 1 ? '+' : '-' }}{{ item.amount }}元</span>
            </div>
            <div class="bbb">
              <span> 订单编号:{{ item.tradeNo }}</span>
              <span>{{ format(item.createdAt) }}</span>
            </div>
          </div>
        </div>
      </div>
    </List>
  </PullRefresh>
</template>
<script lang="ts">
export default {
  name: 'SpreadProfit',
}

</script>

<script lang="ts" setup>
import { flowRecord } from '/@/apiFetchHooks/sys/tran'
import { appStore } from '/@/store/modules/app'
import { PullRefresh, List } from 'vant'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import Moment from 'moment'
const props = defineProps<{
  profitData?: any,
  date?: string,
}>()

const userInfo = computed(() => appStore.getUserInfoState)
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const listData = ref<any>([])
const format = (val: any) => {
  return Moment(val).format('YYYY-MM-DD HH:mm:ss')
}

const params = reactive<any>({
  page: 1,
  pageSize: 20,
  date: undefined,
  tranType: 6,
})


watch(
  () => props.date,
  (v) => {
    console.log('xxxx')
    params.date = v ? Moment(v).format('YYYY-MM-DD') : undefined
    onRefresh()
  }
)

const getData = async () => {
  loading.value = true
  const { data } = await flowRecord(params)
  loading.value = false
  if (!data || data.length === 0) {
    finished.value = true
    return
  }
  params.page++
  listData.value.push(...data)
  if (data.length < params.pageSize) {
    finished.value = true
    return
  }
}

const onRefresh = async () => {
  listData.value = []
  params.page = 1
  refreshing.value = false
  finished.value = false
  getData()
}
onMounted(() => {
  getData()
})

</script>

<style lang="less" scoped>
section {
  width: 100%;
  height: 230px;
  margin: 0 auto;
  margin-top: 25px;
  background: url('/@/assets1/mine/vip/spread_profit_bg.png') no-repeat;
  background-size: 100% 100%;
  display: flex;
  flex-direction: column;
  position: relative;

  .title-container {
    display: flex;
    margin-top: 25px;
    justify-content: center;

    span {
      display: block;
      width: 50%;
      text-align: center;
      font-size: 14px;
      color: White;
    }
  }

  .content-container {
    margin-top: 10px;
    display: flex;
    justify-content: center;

    span {
      display: block;
      width: 50%;
      text-align: center;
      font-size: 24px;
      font-weight: bold;
      color: white;
    }
  }

  .bbbbb {
    height: 20px;
    width: 300px;
    margin: 0 auto;
    display: flex;
    margin-top: 20px;
    align-items: center;

    img {
      width: 15px;
      height: 16px;
    }

    span {
      font-size: 14px;
      color: #FFFFFF;
      margin-left: 3px;
    }

    .ggg {
      color: #B93FFF;
    }

    .ppp {
      color: #B93FFF;
    }
  }

  .line1 {
    position: absolute;
    width: 1px;
    height: 60px;
    opacity: 0.1;
    background: #F4F4F4;
    top: 20px;
    left: 50%;
  }

  .line2 {
    position: absolute;
    width: 1px;
    height: 60px;
    opacity: 0.1;
    background: #F4F4F4;
    top: 110px;
    left: 50%;
  }
}

p {
  color: white;
  font-size: 16px;
  margin-top: 20px;
  margin-left: 4%;
  text-align: left;
}

.container {
  padding-top: 5px;

  .list {
    .item {
      width: 94%;
      height: 80px;
      margin: 0 auto;
      margin-bottom: 10px;
      background: #262736;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: white;
      border-radius: 6px;

      img {
        margin-left: 10px;
        width: 36px;
        height: 36px;
      }

      .rrr {
        margin-left: 10px;
        margin-right: 10px;
        height: 40px;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        text-align: left;

        .ttt {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-weight: medium;

          .name {
            font-size: 16px;
            color: #FFFFFF;
          }

          .ppp {
            font-size: 20px;
            color: #B93FFF;
          }
        }

        .bbb {
          margin-top: 5px;
          display: flex;
          align-items: center;
          justify-content: space-between;

          span {
            font-size: 11px;
            color: #A4A4B2;
          }
        }
      }
    }
  }
}
</style>
