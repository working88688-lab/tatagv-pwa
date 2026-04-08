<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-09 19:38:52
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/vip/index.vue
-->
<template>
  <Page :loading="false" class="view">
    <Sticky>
      <section>
        <header>
          <div class="title">VIP会员</div>
          <button class="button" @click="back">
            <Icon name="arrow-left" size="22" color="#fff" />
          </button>
          <span @click="router.push({ path: RechargeListPageEnum.path })">充值记录</span>
        </header>
        <div class="notice">
          <div class="icon">
            <img src="/@/assets1/mine/vip/alaram.png" alt="">
          </div>
          <div class="rrrr">
            <NoticeBar scrollable :text="vipNotice" background="none" color="#fff" speed="20" />
          </div>
        </div>
      </section>
    </Sticky>
    <Vip />
  </Page>
</template>

<script lang="ts">
import { VipCenterPageEnum, RechargeListPageEnum } from '/@/enums/pageEnum'
import { getVipNoticeItemsReq } from '/@/apiFetchHooks/sys/tran'
import { computed } from 'vue'
export default {
  name: VipCenterPageEnum.name,
}
</script>

<script lang="ts" setup>
import { Icon, NoticeBar, Sticky } from 'vant'
import { useRouter } from 'vue-router'
import Page from '/@/layouts/page'
import Vip from './coms/vip.vue'
const router = useRouter()
const { data } = getVipNoticeItemsReq()
const items = computed(() => data.value?.data ?? [])

const vipNotice = computed(() => {
  if (items.value.length > 0) {
    const contents = items.value.map((v) => {
      const s = v.name + ':' + v.content
      return s
    })
    if (contents.length > 0) {
      return contents.join(';')
    }
    return ''
  }
  return ''
})

const back = () => {
  router.go(-1)
}
</script>

<style lang="less" scoped>
section {
  width: 100%;
  height: 100px;
  background: url('/@/assets1/mine/vip/vip_bg.png') no-repeat;
  background-size: 100% 210px;
  padding-top: 15px;

  header {
    width: calc(100% - 24px);
    padding: 0 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: white;

    .title {
      position: absolute;
      left: 0;
      top: 15px;
      width: 100%;
      font-size: 19px;
      font-weight: bold;
      color: #F6C246;
      z-index: 1;
    }

    button {
      outline: none;
      display: flex;
      align-items: center;
      background: none;
      border: none;
      z-index: 100;
    }

    span {
      font-size: 15px;
      font-weight: medium;
      z-index: 100;
    }
  }

  .notice {
    width: 100%;
    height: 33px;
    margin-top: 15px;
    display: flex;
    align-items: center;
    text-align: left;
    background-color: rgba(0, 0, 0, 0.6);

    .icon {
      width: 29px;
      height: 28px;
      margin-left: 3%;

      img {
        width: 100%;
        height: 100%;
      }
    }

    .rrrr {
      flex: 1;
    }
  }
}
</style>
