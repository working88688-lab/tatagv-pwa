<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/focusOn/index.vue
 * @Date: 2021-09-29 22:50:17
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-09 10:33:53
 * @Description: 
-->
<template>
  <Page :loading="false">
    <HeaderTab title="我的关注" />
    <PullRefreshList :config="config">
      <section>
        <router-link :to="`${StudioInfoPageEnum.jump}${item.userId}`" v-for="(item, i) in config.dataList.value" :key="i"
          class="groupItem">
          <div class="avatar">
            <Avatar :src="item.logo" />
            <div class="up" v-if="item.blogger">
              <img src="/@/assets1/mine/isup.png" alt="">
            </div>
          </div>
          <div class="info">
            <div class="name">{{ item.nickName }}</div>
            <div class="num">{{ item.workNum }}作品</div>
          </div>
        </router-link>
      </section>
    </PullRefreshList>
  </Page>
</template>

<script lang="ts">
import { FocusOnPageEnum, StudioInfoPageEnum } from '/@/enums/pageEnum'
export default {
  name: FocusOnPageEnum.name,
}
</script>

<script lang="ts" setup>
import { onMounted } from 'vue'
import Page from '/@/layouts/page'
import { Avatar } from '/@/components/Avatar'
import { useFetchUserAtten } from '/@/apiFetchHooks/account/index'

import { PullRefreshList } from '/@/components/PullRefreshList'
import { HeaderTab } from '/@/components/HeaderTab'
const { ...config } = useFetchUserAtten(true)
onMounted(() => {
  config.run()
})


</script>

<style lang="less" scoped>
section {
  width: 100vw;
  display: flex;
  flex-direction: column;
  margin-top: 10px;

  .groupItem {
    width: 96%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    position: relative;

    .avatar {
      width: 60px;
      height: 60px;
      margin-right: 10px;
      position: relative;

      .up {
        position: absolute;
        right: -2px;
        bottom: -3px;
        width: 27px;
        height: 27px;

        img {
          width: 100%;
          height: 100%;
        }
      }

    }

    .info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      color: white;
      font-size: 16px;
      font-weight: medium;

      .num {
        font-size: 12px;
        color: #9897A7;
      }
    }
  }
}
</style>
