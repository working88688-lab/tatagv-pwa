<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/mine/fans/index.vue
 * @Date: 2021-09-29 22:50:17
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-09 10:33:37
 * @Description: 
-->
<template>
  <Page :loading="false">
    <HeaderTab title="我的粉丝" />
    <PullRefreshList :config="config">
      <section>
        <button v-for="(item, i) in config.dataList.value" :key="i" class="groupItem" @click="toBloger(item)"
          @auxclick="toBloger(item)">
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
        </button>
      </section>
    </PullRefreshList>
  </Page>
</template>

<script lang="ts">
import { FansPageEnum, StudioInfoPageEnum } from '/@/enums/pageEnum'
import { UserInfo } from '/@/models/sys/userModel'
import { Avatar } from '/@/components/Avatar'
export default {
  name: FansPageEnum.name,
  components: { Avatar }
}
</script>

<script lang="ts" setup>
import { onMounted } from 'vue'
import Page from '/@/layouts/page'
import { useFetchUserAtten } from '/@/apiFetchHooks/account/index'
import { PullRefreshList } from '/@/components/PullRefreshList'
import { HeaderTab } from '/@/components/HeaderTab'
import { useRouter } from 'vue-router'

const { ...config } = useFetchUserAtten(false)
const router = useRouter()

const toBloger = (item: UserInfo) => {
  // if (item.blogger) {
  router.push({
    path: `${StudioInfoPageEnum.jump}${item.userId}`,
  })
  // }
}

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
    background: none;
    border: none;
    position: relative;

    .avatar {
      width: 60px;
      height: 60px;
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
      margin-left: 12px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      color: white;
      font-weight: medium;
      font-size: 16px;

      .num {
        font-size: 12px;
        color: #9897A7;
      }
    }
  }
}
</style>
