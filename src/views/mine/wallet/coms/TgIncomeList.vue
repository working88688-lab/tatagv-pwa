<!--
 * @Author: lichunfeng
 * @FilePath: /occident_app/src/views/mine/wallet/coms/TgIncomeList.vue
 * @Date: 2021-11-04 18:17:30
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-07-08 14:37:49
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-05-18 10:50:48
 * @Description: 社区
-->
<template>
  <PullRefresh v-model="refreshing" @refresh="onRefresh">
    <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getData" class="detailsList">
      <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/errors/data_empty.png"
        style="width: 162px; margin-top: 60px" />
      <template v-else>
        <div class="item" v-for="(item, i) in listData" :key="i" :style="detailsStyle">
          <img :src="payIcon(item.payType)" :style="iconStyle" />
          <div class="msg">
            <div class="type" :style="{ fontSize: size16 }">{{ item.title }}</div>
            <div class="date" :style="{ fontSize: size12 }">{{ format(item.createdAt) }}</div>
          </div>
          <span :class="{ red: item.mark == 1 }" :style="{ fontSize: size18 }">{{ item.mark == 1 ? '+' : '-' }}{{
              numtoFixed(item.amount)
          }}元</span>
        </div>
      </template>
    </List>
  </PullRefresh>
</template>

<script lang="ts">
export default {
  name: 'TgIncomeList',
}
</script>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { Icon, PullRefresh, List, Toast } from 'vant'
import { flowRecord } from '/@/apiFetchHooks/sys/tran'
import { appStore } from '/@/store/modules/app'
import Image from '/@/components/pic/index.vue'
import { useComputedStyle, useAdaptPx, useAdaptSpacing } from '/@/hooks/web/useComputedStyle'
import zfb from '/@/assets/vip/ic_p_zfb.png'
import wx from '/@/assets/vip/ic_p_wx.png'
import shanfu from '/@/assets/vip/ic_p_shanfu.png'
import balance from '/@/assets/vip/ic_p_balance.png'
import Moment from 'moment'
import { numtoFixed } from '/@/utils/toFixed'
Moment.locale('zh-cn')

const props = defineProps<{
  date: any
}>()

const emits = defineEmits<{
  (event: 'close'): void
}>()

const format = (val: any) => {
  return Moment(val).format('YYYY-MM-DD HH:mm')
}

const detailsStyle = computed(() => useComputedStyle(368 / 4, 91 / 368))
const iconStyle = computed(() => useComputedStyle(70 / 4, 1))
const sectionPaddingStyle = computed(() => useAdaptSpacing(10, 16, 50, 16))
const size70 = computed(() => useAdaptPx(70))
const size18 = computed(() => useAdaptPx(18))
const size16 = computed(() => useAdaptPx(16))
const size12 = computed(() => useAdaptPx(12))
const size4 = computed(() => useAdaptPx(4))

const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const listData = ref<any>([])
const params = reactive<any>({
  page: 1,
  pageSize: 20,
  date: undefined,
  tranType: 6,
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

watch(
  () => props.date,
  (v) => {
    params.date = v ? Moment(v).format('YYYY-MM-DD') : undefined
    onRefresh()
  }
)

const back = () => {
  emits('close')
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

.detailsList {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  .item {
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    background: #fff;
    border-radius: 6px;

    .msg {
      flex: 1;
      margin: 0 5px;
      display: flex;
      flex-direction: column;

      .type {
        font-family: PingFangSC-Medium;
        color: #333;
      }

      .date {
        font-family: PingFangSC-Regular;
        color: #afafaf;
      }
    }

    span {
      font-family: PingFangSC-Medium;
      color: #999;
    }

    .red {
      color: #f6378f;
    }
  }
}
</style>
