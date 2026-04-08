<!--
 * @Author: zi_qi
 * @Date: 2023-02-20 09:10:40
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-28 09:39:42
 * @Description: 
-->

<script lang="ts">
  import { useRouter, useRoute } from 'vue-router'
  import { StudioInfoPageEnum } from '/@/enums/pageEnum'
  import { useFetchGetUserInfo } from '/@/apiFetchHooks/sys/account'
  import useNumberFormat from '/@/hooks/web/useNumberFormat'
  import { useFetchBloogerAtten, useFetchBloogerUnAtten } from '/@/apiFetchHooks/home'
  import { appStore } from '/@/store/modules/app'
  export default {
    name: StudioInfoPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { onMounted } from 'vue'
  import { Icon } from 'vant'
  import Page from '/@/layouts/page'
  import { Avatar } from '/@/components/Avatar'
  import m from '/@/assets1/mine/level/month.png'
  import q from '/@/assets1/mine/level/quater.png'
  import y from '/@/assets1/mine/level/year.png'
  import f from '/@/assets1/mine/level/forever.png'
  import UserTab from './components/UserTab.vue'
  const props = defineProps<{
    id: number
  }>()
  const router = useRouter()
  const { run: atten } = useFetchBloogerAtten()
  const { run: unatten } = useFetchBloogerUnAtten()
  const { data: userData, run } = useFetchGetUserInfo()
  function handleBack() {
    router.back()
  }
  function initVipIcon(type: number) {
    switch (type) {
      case 3:
        return m
      case 4:
        return q
      case 5:
        return y
      case 6:
        return f
    }
  }
  async function handleAtten() {
    if (!userData.value) return
    if (userData.value?.attentionHe) {
      await unatten({ toUserId: userData.value.userId })
      userData.value.attentionHe = false
    } else {
      await atten({ toUserId: userData.value.userId })
      userData.value.attentionHe = true
    }
    appStore.commitAttentionRefresh(userData.value.userId)
  }
  onMounted(() => {
    run({ userId: props.id })
  })
</script>
<template>
  <Page :loading="false" class="studio_page">
    <div class="back" @click="handleBack"><Icon name="arrow-left" size="24" color="#fff" /></div>
    <div class="ttt">
      <div class="bg">
        <img src="/@/assets/home/user_bg.png" alt="" />
      </div>
      <div class="hu"></div>
      <div class="info">
        <div class="logo">
          <div class="ava">
            <Avatar :src="userData?.logo!" />
            <div class="blo" v-if="userData?.blogger">
              <img src="/@/assets/home/ic_up.png" alt="" />
            </div>
          </div>
        </div>
        <div class="nums">
          <div class="num">
            <span>{{ useNumberFormat(userData?.bu!) || 0 }}</span>
            <span class="t">粉丝</span>
          </div>
          <div class="num">
            <span>{{ useNumberFormat(userData?.ua!) || 0 }}</span>
            <span class="t">关注</span>
          </div>
          <div class="num">
            <span>{{ useNumberFormat(userData?.workNum!) || 0 }}</span>
            <span class="t">作品</span>
          </div>
        </div>
        <div class="btn" @click="handleAtten" :class="{ atten: userData?.attentionHe }">{{
          userData?.attentionHe ? '已关注' : '关注'
        }}</div>
      </div>
    </div>
    <div class="info1">
      <div class="nick"
        >{{ userData?.nickName }}
        <img :src="initVipIcon(userData?.vipType!)" alt="" />
      </div>
      <div class="userId">用户ID：{{ userData?.userId }}</div>
      <div class="desc">{{
        userData?.personSign ? userData?.personSign : '才不是懒得写签名呢，只是这个人很神秘！'
      }}</div>
    </div>
    <UserTab :id="id" />
  </Page>
</template>
<style lang="less" scoped>
  .studio_page {
    .back {
      position: fixed;
      left: 5px;
      top: 50px;
      z-index: 999;
    }
    .ttt {
      width: 400px;
      height: 204px;
      position: relative;
      .bg {
        width: 400px;
        height: 174px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .hu {
        width: 400px;
        height: 60px;
        border-radius: 15px 15px 0 0;
        position: absolute;
        bottom: 0;
        left: 0;
        background-color: #14151d;
      }
      .info {
        width: 372px;
        display: flex;
        position: absolute;
        left: 14px;
        bottom: 0;
        justify-content: space-between;
        .logo {
          background-image: linear-gradient(#d72bff, #9a50ff, #0f00bf);
          border-radius: 85px;
          height: 85px;
          width: 85px;
          display: flex;
          align-items: center;
          justify-content: center;
          .ava {
            width: 81px;
            height: 81px;
            position: relative;
            .blo {
              width: 24px;
              height: 24px;
              position: absolute;
              right: 0px;
              bottom: 0;
              img {
                width: 100%;
                height: 100%;
              }
            }
          }
        }
        .nums {
          display: flex;
          align-items: center;
          flex: 1;
          margin-left: 26px;
          .num {
            display: flex;
            flex-direction: column;
            margin-right: 30px;
            margin-top: 10px;
            span {
              font-family: PingFangSC-Regular;
              font-size: 13px;
              color: #ffffff;
              letter-spacing: 0;
            }
            .t {
              color: #9897a7;
            }
          }
        }
        .btn {
          width: 68px;
          height: 26px;
          border-radius: 13px;
          line-height: 26px;
          background: #fef100;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #0c0935;
          letter-spacing: 0;
          margin-top: 35px;
        }
        .atten {
          background: #262736;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #8b8b98;
        }
      }
    }
    .info1 {
      width: 372px;
      margin: 17px auto 0;
      text-align: left;
      .nick {
        font-family: PingFangSC-Medium;
        font-size: 20px;
        color: #f3f4f5;
        letter-spacing: 0;
        display: flex;
        align-items: center;
        img {
          height: 18px;
          margin-left: 6px;
        }
      }
      .userId {
        font-family: PingFangSC-Regular;
        font-size: 11px;
        color: #9a99b2;
        letter-spacing: 0;
        margin-top: 5px;
      }
      .desc {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #f3f4f5;
        letter-spacing: 0;
        margin-top: 12px;
      }
    }
  }
</style>
