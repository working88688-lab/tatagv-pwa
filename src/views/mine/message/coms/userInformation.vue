<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/message/coms/userInformation.vue
 * @Date: 2021-10-04 22:49:41
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 20:27:31
 * @Description: 
-->
<template>
  <PullRefresh v-model="refreshing" @refresh="onRefresh">
    <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getList" class="noticeList">
      <img v-if="listData.length == 0 && !loading" class="none" src="/@/assets/ic_none.png"
        style="width: 120px; margin-top: 100px" />
      <template v-else>
        <NoticeItem v-if="props.informationType !== 5" v-for="(item, i) in listData" :key="i" :data="item"
          class="noticeItem" />
        <div v-else class="fansItem" v-for="(item, i) in listData">
          <div class="avatar">
            <Image :src="item.producerLogo" :is-avatar="true" />
          </div>
          <div class="info-container">
            <div class="top-container">
              <span class="name">{{ item.producerName }}</span>
              <span class="action">{{ item.msgActionDesc }}</span>
            </div>
            <span class="time">{{ format(item.createdAt) }}</span>
          </div>
        </div>
      </template>
    </List>
  </PullRefresh>
</template>

<script lang="ts">
import { useRouter } from 'vue-router'
export default {
  name: 'UserInformation',
}
</script>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { PullRefresh, List, Popup, Toast, Icon } from 'vant'
import { appStore } from '/@/store/modules/app'
import { getUserNotice } from '/@/apiFetchHooks/sys/sys'
import NoticeItem from './noticeItem.vue'
import Image from '/@/components/Pic/index.vue'
import Moment from 'moment'
Moment.locale('zh-cn')

const props = defineProps<{
  informationType?: number
}>()

const format = (val: any) => {
  return Moment(val).format('MM-DD')
}

const userId = computed(() => appStore.getUserInfoState.userId)
const router = useRouter()
const refreshing = ref(false)
const finished = ref(false)
const loading = ref(false)
const listData = ref<any>([])
const pageParams = reactive<any>({
  page: 1,
  pageSize: 20,
  informationType: props.informationType,
})

const getList = async () => {
  loading.value = true
  const action = getUserNotice
  const { data } = await action(pageParams)
  if (data.length === 0) {
    finished.value = true
    loading.value = false
    return
  }
  pageParams.page++
  listData.value.push(...data)
  loading.value = false
  if (data.length < pageParams.pageSize) {
    finished.value = true
    return
  }
}

const onRefresh = async () => {
  listData.value = []
  pageParams.page = 1
  refreshing.value = false
  finished.value = false
  getList()
}
</script>

<style lang="less" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.noticeList {
  width: 94%;
  min-height: 30vh;
  margin: 0 auto;
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .noticeItem {
    width: 100%;
  }

  .fansItem {
    width: 100%;
    height: 55px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;

    .avatar {
      width: 50px;
      height: 50px;
      border-radius: 25px;
      overflow: hidden;
    }

    .info-container {
      margin-left: 10px;
      height: 50px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;

      span {
        display: block;
        text-align: left;
      }

      .top-container {
        display: flex;
        align-items: center;

        .name {
          font-weight: medium;
          font-size: 16px;
          color: white;
        }

        .action {
          font-size: 16px;
          color: #939393;
          margin-left: 10px;
        }
      }

      .time {
        font-size: 12px;
        margin-top: 3px;
        color: #959595;
      }
    }
  }
}
</style>
