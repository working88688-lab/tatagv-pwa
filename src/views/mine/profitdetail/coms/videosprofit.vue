<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-02 19:22:38
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/profitdetail/coms/videosprofit.vue
-->

<template>
  <section>
    <div class="title-container">
      <span>今日收益（金币）</span>
      <span>总收益（金币）</span>
    </div>
    <div class="content-container">
      <span>{{ props.profitData?.todayIncome ?? 0 }}</span>
      <span>{{ props.profitData?.totalIncome ?? 0 }}</span>
    </div>
    <div class="bbbbb">
      <img src="/@/assets1/mine/vip/profit_light.png" alt="">
      <span>您当前的等级为</span>
      <span class="ggg">{{ props.profitData?.grade ?? 0 }}级</span>
      <span>，分成比例为</span>
      <span class="ppp">{{ props.profitData?.promRatio ?? 0 }}%</span>
    </div>
    <div class="line"></div>
  </section>
  <PullRefresh v-model="refreshing" @refresh="onRefresh">
    <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getData" class="container">
      <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/ic_none.png"
        style="width: 120px; margin-top: 80px" />
      <div class="list" v-else>
        <div class="item" v-for="item in listData" :key="item.name"
          @click="router.push({ path: IncomeDetailPageEnum.path, query: { id: item.id } })">
          <div class="avatar-container">
            <Image :src="item.image ? domain + item.image : ''" />
          </div>
          <div class="center">
            <div class="name">{{ item.name }}</div>
            <div class="time">{{ format(item.createdAt) }}</div>
            <div class="desc">
              <div class="l"> 总收益:
                <span>{{ item.gold }}金币</span>
              </div>
              <div class="checkmore">查看详情></div>
            </div>
          </div>
        </div>
      </div>
    </List>
  </PullRefresh>
</template>
<script lang="ts">
export default {
  name: 'VideosProfit',
}

</script>

<script lang="ts" setup>
import { IncomeDetailPageEnum } from '/@/enums/pageEnum'
import { userIncome } from '/@/apiFetchHooks/sys/tran'
import { appStore } from '/@/store/modules/app'
import { useRouter } from 'vue-router'
import { PullRefresh, List } from 'vant'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { Image } from '/@/components/Image'
import Moment from 'moment'
const props = defineProps<{
  profitData?: any,
  date?: string,
}>()

const userInfo = computed(() => appStore.getUserInfoState)
const domain = computed(() => userInfo.value.imgDomain)
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const listData = ref<any>([])
const router = useRouter()
const format = (val: any) => {
  return Moment(val).format('YYYY-MM-DD HH:mm:ss')
}

const params = reactive<any>({
  page: 1,
  pageSize: 20,
  date: undefined,
  incomeType: 1,
})


watch(
  () => props.date,
  (v) => {
    console.log(v)
    params.date = v ? Moment(v).format('YYYY-MM-DD') : undefined
    onRefresh()
  }
)

const getData = async () => {
  loading.value = true
  const { data } = await userIncome(params)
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
  height: 136px;
  margin: 0 auto;
  margin-top: 25px;
  background: url('/@/assets1/mine/vip/profit_bg.png') no-repeat;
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

  .line {
    position: absolute;
    width: 1px;
    height: 60px;
    opacity: 0.1;
    background: #F4F4F4;
    top: 20px;
    left: 50%;
  }
}

.container {
  padding-top: 30px;

  .list {
    .item {
      width: 94%;
      height: 104px;
      margin: 0 auto;
      margin-bottom: 15px;

      display: flex;
      align-items: center;
      justify-content: space-between;
      color: white;

      .avatar-container {
        width: 182px;
        height: 104px;
        border-radius: 6px;
        overflow: hidden;
      }

      .center {
        margin-left: 10px;
        height: 100px;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .name {
          text-align: left;
          font-size: 13px;
        }

        .time {
          font-size: 12px;
          color: #999;
          text-align: left;
        }

        .desc {
          text-align: left;
          font-size: 12px;
          color: #999;
          display: flex;
          justify-content: space-between;

          .l {
            display: flex;
            align-items: center;

            span {
              margin-left: 3px;
              color: #B93FFF;
            }
          }

          .checkmore {
            color: white;
          }

        }
      }

      // .checkmore {
      //   margin-right: 12px;
      //   text-align: right;
      //   font-size: 13px;
      // }
    }
  }
}
</style>
