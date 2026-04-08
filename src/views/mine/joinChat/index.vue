<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/joinChat/index.vue
 * @Date: 2021-09-29 22:50:17
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 09:09:17
 * @Description: 
-->
<template>
  <Page :loading="false" class="main">
    <HeaderTab title="加群开车" />
    <div v-if="data?.length == 0" class="none">
      <img src="/@/assets/ic_none.png" style="width: 120px; margin-top: 60px" />
      <div class="noneText">空空的什么也没有</div>
    </div>
    <section v-else>
      <a v-for="(item, i) in data" :key="i" class="groupItem" :href="item.link" target="_blank">
        <img :src="groupTypes[item.groupType]" class="icon" />
        <span>{{ item.name }}</span>
        <img src="/@/assets1/mine/joinchat/join.png" alt="" class="join">
      </a>
    </section>
  </Page>
</template>

<script lang="ts">
import { JoinChatPageEnum } from '/@/enums/pageEnum'
export default {
  name: JoinChatPageEnum.name,
}
</script>

<script lang="ts" setup>
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import { reactive } from 'vue'
import { useFetchGroupList } from '/@/apiFetchHooks/account/index'
import enigma from '/@/assets1/mine/joinchat/em.png'
import potato from '/@/assets1/mine/joinchat/pt.png'
import qq from '/@/assets1/mine/joinchat/qq.png'
import wx from '/@/assets1/mine/joinchat/wx.png'
import telegram from '/@/assets1/mine/joinchat/tg.png'

const groupTypes = reactive({
  1: telegram,
  2: potato,
  3: qq,
  4: wx,
  5: enigma,
})

const { data } = useFetchGroupList(1)
</script>

<style lang="less" scoped>
.main {
  .none {
    .noneText {
      margin-top: 10px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.6);
    }
  }

  section {
    width: 100%;
    padding-top: 30px;

    .groupItem {
      width: 90%;
      height: 60px;
      margin: 0 auto;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      position: relative;

      .icon {
        width: 60px;
        height: 60px;
      }

      span {
        color: white;
        font-size: 16px;
        font-weight: medium;
        display: block;
        margin-left: 10px;
      }

      .join {
        position: absolute;
        right: 0;
        width: 70px;
        height: 26px;
        top: 17px;
      }
    }
  }
}
</style>
