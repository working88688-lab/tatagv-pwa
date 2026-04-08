<!--
  * @Author: wangdazhuang
  * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-03-08 16:44:09
 * @LastEditors: wangdazhuang
  * @Description: 
 * @FilePath: /nantong_app/src/views/mine/share/index.vue
 -->
<template>
  <Page :loading="false" class="view">
    <div class="bg"></div>
    <div class="center_box">
      <main>
        <span class="title">好友开通VIP立即享受消费返现</span>
        <div class="num">
          <span class="n">{{ resp?.successProcess ?? 0 }}</span>
          <span class="n">{{ resp?.registerProcess ?? 0 }}</span>
          <span class="n">{{ resp?.totalIncome ?? 0 }}</span>
        </div>
        <div class="titles">
          <span class="n">成功邀请数</span>
          <span class="n">注册用户数</span>
          <span class="n">累计收入</span>
        </div>
        <div class="btns">
          <div class="btn" @click="router.push({ path: MineSpreadProfitDetailPageEnum.path })">
            <img src="/@/assets1/mine/share/profit_detail.png" alt="">
          </div>

          <div class="btn" @click="router.push({ path: MineSpreadPageEnum.path })">
            <img src="/@/assets1/mine/share/spread_record.png" alt="">
          </div>

          <div class="btn" @click="router.push({ path: ShareActionPageEnum.path })">
            <img src="/@/assets1/mine/share/tospread.png" alt="">
          </div>
        </div>
      </main>
    </div>
    <div class="advantage"></div>

    <div class="tab_back" @click="router.back()">
      <div class="back_img">
        <Icon name="arrow-left" :color="'#fff'" />
      </div>
    </div>

  </Page>
</template>
 
<script lang="ts">
import { ShareAndSpreadPageEnum, MineSpreadProfitDetailPageEnum, MineSpreadPageEnum, ShareActionPageEnum } from '/@/enums/pageEnum'
export default {
  name: ShareAndSpreadPageEnum.name,
}
</script>
 
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import Page from '/@/layouts/page'
import {
  getshareResultConfig,
} from '/@/apiFetchHooks/account/index'
import { Icon } from 'vant'
import { useRouter } from 'vue-router'
const router = useRouter()

const resp = ref<any>()
const getLink = async () => {
  const res = await getshareResultConfig()
  resp.value = (res as any)
}

onMounted(() => {
  getLink()
})
</script>
 
<style lang="less" scoped>
.view {
  position: relative;
  padding-bottom: 10px;

  .bg {
    width: 100%;
    height: 480px;
    background: url('/@/assets1/mine/share/bg.png') no-repeat;
    background-size: 100% 100%;
  }

  .center_box {
    width: 92%;
    height: 176px;
    margin: 0 auto;
    background: url('/@/assets1/mine/share/center_bg.png') no-repeat;
    background-size: 100% 100%;
    z-index: 100;
    margin-top: -120px;

    main {
      width: 92%;
      margin: 0 auto;
      padding: 15px 0;
      text-align: left;

      .title {
        font-weight: medium;
        font-size: 16px;
        color: #382304;
      }

      .num {
        margin-top: 25px;
        display: flex;
        align-items: center;

        .n {
          display: block;
          width: 33.33%;
          text-align: center;
          font-weight: medium;
          font-size: 20px;
          color: #382304;
        }
      }

      .titles {
        margin-top: 5px;
        display: flex;
        align-items: center;

        .n {
          display: block;
          width: 33.33%;
          text-align: center;
          font-size: 12px;
          color: #382304;
        }
      }

      .btns {
        margin-top: 20px;
        height: 42px;
        display: flex;
        justify-content: space-between;

        .btn {
          width: 108px;
          height: 42px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }

  .advantage {
    width: 92%;
    height: 294px;
    margin: 0 auto;
    background: url('/@/assets1/mine/share/advantage.png') no-repeat;
    background-size: 100% 100%;
    margin-top: 20px;
  }



  .tab_back {
    display: flex;
    align-items: center;
    position: fixed;
    z-index: 999;
    top: 0;
    left: 3%;
    height: 50px;

    .back_img {
      font-size: 24px;
    }
  }
}
</style>
 