<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/message/coms/noticeItem.vue
 * @Date: 2021-10-04 22:49:41
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 20:26:04
 * @Description: 
-->
<template>
  <div class="noticeItem">
    <div class="avatar">
      <Avatar :src="data.producerLogo ? domain + data.producerLogo : ''" />
    </div>
    <button class="notice" @click="handleNotice(data)">
      <div class="user">
        <div class="name">
          {{ data.producerName }} <span>{{ data.msgActionDesc }}</span>
        </div>
        <div class="time">{{ format(data.createdAt) }}</div>
      </div>
      <div class="content">{{ data.content }}
      </div>
      <div v-if="data.quoteMsg" class="quoteMsg">
        <div v-if="data.quoteMsg.quoteSubImg" class="cover">
          <Image :src="data.quoteMsg.quoteSubImg ? domain + data.quoteMsg.quoteSubImg : ''" />
        </div>
        <div class="subType">{{ data.quoteMsg.quoteSubContent }}</div>
      </div>
      <div v-if="data.informationType == 4" class="reply">回复>
      </div>
    </button>
  </div>
</template>

<script lang="ts">
export default {
  name: 'NoticeItem',
}
</script>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { Avatar } from '/@/components/Avatar';
import { Image } from '/@/components/Image'
import { useAdaptPx } from '/@/hooks/web/useComputedStyle'
import { useRouter } from 'vue-router'
import Moment from 'moment'
import { appStore } from '/@/store/modules/app';
Moment.locale('zh-cn')
const domain = computed(() => appStore.getUserInfoState.imgDomain)


const props = defineProps<{
  data: { [propName: string]: any }
}>()

const format = (val: any) => {
  return Moment(val).format('MM-DD')
}

const size40 = computed(() => useAdaptPx(40))
const size10 = computed(() => useAdaptPx(10))
const router = useRouter()
const handleNotice = (item: any) => {
  if (item.quoteMsg) {
    if (item.quoteMsg.quoteSubLinkType == 1) {
      router.push(`/dynamicDetails?dynamicId=${item.quoteMsg.quoteSubId}`)
    } else if (item.quoteMsg.quoteSubLinkType == 2) {
      router.push(`/play/${item.quoteMsg.quoteSubId}`)
    } else if (item.quoteMsg.quoteSubLinkType == 3) {
      router.push(`/seekDetails?seekId=${item.quoteMsg.quoteSubId}`)
    }
  }
}
</script>

<style lang="less" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.noticeItem {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;

  .avatar {
    width: 44px;
    height: 44px;
    margin-right: 12px;
  }

  .notice {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    background: none;
    border: none;

    .user {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      font-size: 12px;

      .name {
        font-weight: bold;
        font-size: 16px;
        color: white;

        span {
          margin-left: 5px;
          font-size: 16px;
          color: #939393;
        }
      }

      .time {
        font-size: 12px;
        color: #959595;
        margin-top: 3px;
      }

      margin-bottom: 10px;
    }

    .content {
      font-size: 16px;
      color: white;
      margin-bottom: 10px;
    }

    .quoteMsg {
      width: 100%;
      padding: 10px;
      background: #262736;
      border-radius: 4px;
      display: flex;
      align-items: center;

      .cover {
        width: 50px;
        height: 50px;
        overflow: hidden;
        border-radius: 4px;
      }

      .subType {
        text-align: left;
        margin-left: 10px;
        font-size: 14px;
        color: white;
      }
    }

    .reply {
      margin-top: 10px;
      background: #262736;
      box-shadow: 0 4px 7px 0 rgba(69, 69, 69, 0.05);
      border-radius: 13.5px;
      width: 57px;
      height: 27px;
      line-height: 27px;
      font-size: 13px;
      color: #FFFFFF;
    }
  }
}
</style>
