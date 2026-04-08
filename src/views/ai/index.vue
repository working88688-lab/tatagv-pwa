<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-08-30 20:14:00
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { AiPageEnum, AIOrdersPageEnum } from '/@/enums/aiPageEnum'
  export default {
    name: AiPageEnum.name,
  }
</script>
<script setup lang="ts">
  import { reactive, ref } from 'vue'
  import { Toast, Icon, Sticky, Popup } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import Page from '/@/layouts/page'
  import AiTypes from './coms/AiTypes.vue'
  import TakeOff from './coms/TakeOff.vue'
  import ChangeFace from './coms/ChangeFace.vue'
  import ChangeVideoFace from './coms/ChangeVideoFace.vue'
  import CustomerChange from './coms/CustomerChange.vue'
  // import CustomerTakeOff from './coms/CustomerTakeOff.vue'
  import { useFetchCustomer } from '/@/apiFetchHooks/sys/customer'

  appStore.fetchUserAssetsInfo()

  const router = useRouter()
  const { data: customerUrl } = useFetchCustomer()

  const curPostType = ref(1)
  const TipsShow = ref(false)
  const coms = reactive<any>({
    1: TakeOff,
    2: ChangeFace,
    3: ChangeVideoFace,
    4: CustomerChange,
    // 5: CustomerTakeOff,
  })

  function setType(type: number) {
    curPostType.value = type
  }

  function jump() {
    router.push(AIOrdersPageEnum.jump)
  }

  const openCustomer = () => {
    // @ts-ignore
    window.location = customerUrl.value?.signUrl
  }
</script>
<template>
  <Page :loading="false" class="aiPage">
    <Sticky>
      <header>
        <button class="back" @click="router.back()">
          <Icon name="arrow-left" size="24" />
        </button>
        <p class="title">AI换脸</p>
        <!-- <button class="record" @click="jump">记录</button> -->
      </header>
    </Sticky>
    <AiTypes @setType="setType" />
    <component :is="coms[curPostType]" />
    <button class="tipsBtn" @click="TipsShow = true"
      ><img src="/@/assets/ai/tips_btn.png" alt=""
    /></button>
  </Page>
  <Popup v-model:show="TipsShow" teleport="body" round>
    <div class="tipsPop">
      <h3>温馨提示</h3>
      <p>1.订单超过12个小时未处理请及时联系在线客服进行解决</p>
      <p>2.去衣效果不理想，超过两次重绘将在第三次进行人工去衣，人工会在24小时内给您制作完成</p>
      <p class="red">3.专属定制Ai换脸长视频请联系在线客服</p>
      <p class="red">4.专属定制视频去衣请联系在线客服</p>
      <p>5.有其他问题欢迎联系在线客服，我们会在第一时间进行处理</p>
      <div class="acts">
        <button @click="openCustomer">在线客服</button>
        <button class="red" @click="TipsShow = false">明白了</button>
      </div>
    </div>
  </Popup>
</template>
<style lang="less" scoped>
  .aiPage {
    background: #090219;
    padding-bottom: 80px;

    button {
      background: none;
      border: none;
      outline: none;
    }
    header {
      width: 100%;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      background: #090219;
      .back {
        padding: 5px 10px;
        position: absolute;
        left: 10px;
        font-size: 16px;
        color: #fff;
      }
      .title {
        font-family: PingFangSC;
        font-size: 17px;
        font-weight: 500;
        color: #fff;
      }
      .record {
        font-family: PingFangSC;
        font-size: 14px;
        color: #fff;
        position: absolute;
        right: 10px;
      }
    }
    .tipsBtn {
      width: 45px;
      height: 45px;
      background: none;
      border: none;
      position: fixed;
      bottom: 120px;
      right: 15px;
      padding: 0;
      z-index: 100;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .tipsPop {
    width: 286px;
    padding: 18px;
    background: #fff;
    h3 {
      font-family: PingFangSC;
      font-size: 18px;
      font-weight: 600;
      color: #333;
      text-align: center;
      margin-top: 0;
    }
    p {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      line-height: 1.33;
      letter-spacing: 0.38px;
      color: #666;
    }
    .red {
      color: #000;
    }
    .acts {
      display: flex;
      justify-content: space-around;
      button {
        width: 120px;
        height: 40px;
        border-radius: 6px;
        background-color: #fff;
        border: solid 1px #7c40ff;
        font-family: PingFangSC;
        font-size: 15px;
        color: #7c40ff;
      }
      .red {
        color: #fff;
        background-color: #7c40ff;
      }
    }
  }
</style>
