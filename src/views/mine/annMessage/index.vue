<!--
 * @Author: zi_qi
 * @Date: 2021-12-22 21:50:23
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 20:43:03
 * @Description: 
-->
<script lang="ts">
import { AnnMessagePageEnum } from '/@/enums/pageEnum'

export default {
  name: AnnMessagePageEnum.name,
}
</script>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useFetchAppAnnouncementList } from '/@/apiFetchHooks/sys/sys'
import { HeaderTab } from '/@/components/HeaderTab'
import Page from '/@/layouts/page/'
import { beforeTime } from '/@/utils/time'

const { run, data } = useFetchAppAnnouncementList({ page: 1, pageSize: 30 })

onMounted(() => {
  run()
})
</script>

<template>
  <Page :loading="false">
    <div class="system_in">
      <HeaderTab title="系统消息" />
      <div v-if="data?.data.length == 0" class="none">
        <img src="/@/assets/ic_none.png" style="width: 120px; margin-top: 80px" />
        <div class="text">空空的什么也没有</div>
      </div>
      <div class="list" v-else>
        <div class="item" v-for="item in data?.data" :key="item.annId">
          <div class="name">{{ item.name }}</div>
          <div class="time">{{ beforeTime(item.createdAt) }}</div>
          <div class="content">{{ item.content }}</div>
        </div>
      </div>
    </div>
  </Page>
</template>

<style lang="less" scoped>
.system_in {
  .none {
    .text {
      margin-top: 15px;
      color: gray;
    }
  }

  .list {
    width: 94%;
    margin: 0 auto;
    margin-top: 20px;

    .item {
      width: 100%;
      margin-bottom: 10px;
      background: #262736;
      box-shadow: 0 4px 7px 0 rgba(69, 69, 69, 0.05);
      border-radius: 8px;
      padding: 12px 0;

      div {
        text-align: left;
        width: 94%;
        margin: 0 auto;
      }

      .name {
        color: white;
        font-size: 15px;
        font-weight: medium;
      }

      .time {
        font-size: 10px;
        color: #9A99B2;
        margin-top: 8px;
      }

      .content {
        font-size: 12px;
        color: #FFFFFF;
        margin-top: 15px;
      }
    }
  }
}
</style>
