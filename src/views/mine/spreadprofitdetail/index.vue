<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-03-09 16:31:21
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/spreadprofitdetail/index.vue
-->

<script lang="ts">
import { MineSpreadProfitDetailPageEnum } from '/@/enums/pageEnum'

export default {
  name: MineSpreadProfitDetailPageEnum.name,
}
</script>

<script setup lang="ts">
import Page from '/@/layouts/page';
import { HeaderTab } from '/@/components/HeaderTab';
import { flowRecord } from '/@/apiFetchHooks/sys/tran'
import { PullRefresh, List } from 'vant'
import { onMounted, reactive, ref } from 'vue'
import Moment from 'moment'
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

<template>
  <Page :loading="false" class="view">
    <HeaderTab title="收益明细" :whiteskin="true" />
    <PullRefresh v-model="refreshing" @refresh="onRefresh">
      <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getData" class="detailsList">
        <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/ic_none.png"
          style="width: 120px; margin-top: 100px" />
        <template v-else>
          <div class="item" v-for="(item, i) in listData" :key="i">
            <img src="/@/assets1/mine/vip/profit_icon.png" alt="" />
            <div class="xxx">
              <div class="t">
                <span class="title">{{ item.title }}</span>
                <span class="ppp">{{ item.mark == 1 ? '+' : '-' }} {{ item.amount }}元</span>
              </div>
              <div class="b">
                <span class="tradeno">订单编号：{{ item.tradeNo }}</span>
                <span class="time">{{ format(item.createdAt) }}</span>
              </div>
            </div>
          </div>
        </template>
      </List>
    </PullRefresh>
  </Page>
</template>

<style lang="less" scoped>
.view {
  background-color: rgb(242, 242, 242);

  .detailsList {
    width: 94%;
    margin: 0 auto;
    margin-top: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;

    .item {
      width: 94%;
      height: 80px;
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      background: white;
      border-radius: 6px;
      padding: 0 3%;

      img {
        width: 40px;
        height: 40px;
      }

      .xxx {
        margin-left: 15px;
        flex: 1;
        height: 50px;
        display: flex;
        flex-direction: column;
        justify-content: center;

        span {
          display: block;
        }

        .t {
          display: flex;
          justify-content: space-between;
          color: #333;

          .title {
            font-size: 16px;
            font-weight: bold;
          }

          .ppp {
            font-weight: bold;
            font-size: 18px;
            color: #FE0303;
          }
        }

        .b {
          color: #999;
          display: flex;
          justify-content: space-between;
          font-size: 11px;

          .tradeno {
            text-align: left;
          }

          .time {
            text-align: right;
          }
        }
      }
    }
  }

}
</style>
