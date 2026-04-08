<!--
 * @Author: lichunfeng
 * @FilePath: /nantong_app/src/views/mine/wallet/details.vue
 * @Date: 2021-11-04 18:17:30
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 15:26:17
 * @Description: 社区
-->
<template>
  <Page :loading="false" class="view">
    <HeaderTab title="钱包明细" :whiteskin="true" />
    <PullRefresh v-model="refreshing" @refresh="onRefresh">
      <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getData" class="detailsList">
        <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/ic_none.png"
          style="width: 120px; margin-top: 100px" />
        <template v-else>
          <div class="item" v-for="(item, i) in listData" :key="i">
            <img :src="payIcon(item.payType ?? 0)" />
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

<script lang="ts">
import { UserWalletDetailsPageEnum } from '/@/enums/pageEnum'
export default {
  name: UserWalletDetailsPageEnum.name,
}
</script>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { PullRefresh, List } from 'vant'
import { flowRecord } from '/@/apiFetchHooks/sys/tran'
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import zfb from '/@/assets1/mine/vip/ic_p_zfb.png'
import wx from '/@/assets1/mine/vip/ic_p_wx.png'
import shanfu from '/@/assets1/mine/vip/ic_p_balance.png'
import balance from '/@/assets1/mine/vip/ic_p_balance.png'
import { useRouter } from 'vue-router'
import Moment from 'moment'
Moment.locale('zh-cn')

const format = (val: any) => {
  return Moment(val).format('YYYY-MM-DD HH:mm')
}

const router = useRouter()
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const listData = ref<any>([])
const params = reactive<any>({
  currencyType: undefined,
  page: 1,
  pageSize: 20,
  tranType: undefined,
})

const payIcon = (type: number) => {
  switch (type) {
    case 0:
      return balance
    case 1:
      return zfb
    case 2:
      return wx
    case 3:
      return shanfu
  }
}

const getData = async () => {
  loading.value = true
  const { data } = await flowRecord(params)
  loading.value = false
  if (data.length === 0) {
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
</style>


<style lang="less" scoped>
.view {
  background-color: rgb(242, 242, 242);
}
</style>
