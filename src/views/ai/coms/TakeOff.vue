<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-08-30 20:13:40
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { createAiBoxOrder } from '/@/apiFetchHooks/ai'
  export default {
    name: 'TakeOff',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Toast, Icon, Popup } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import AiImgUp from './AiImgUp.vue'
  import JumpOrder from './JumpOrder.vue'
  import PayTips from './PayTips.vue'

  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const userAssets = computed(() => appStore.getUserAssets)
  const payShow = ref(false)
  const aiEntranceConfig = computed(() => appStore.getAiEntranceConfig)
  const price = computed(() => aiEntranceConfig.value.rcPrice)
  const upKey = ref(0)
  const sliderVal = ref(15)
  const loading = ref(false)
  const postParams = reactive<any>({
    file: null,
    originalImg: undefined,
    type: 1,
  })

  async function submit() {
    if (!postParams.file) {
      Toast.fail('请先完成图片上传')
      return
    }
    if (userAssets.value.gold < price.value && !userInfo.value.aiNum) {
      appStore.commitChangeIsViewGoldCoinTip(true)
      return
    }
    const formParams = new FormData()
    formParams.append('file', postParams.file)
    formParams.append('originalImg', postParams.originalImg)
    formParams.append('type', postParams.type)
    loading.value = true
    try {
      const res = await createAiBoxOrder(formParams as any)
      sliderVal.value = 100
      payShow.value = false
      Toast.success('下单成功,请在记录中查看')
      appStore.fetchUserAssetsInfo()
      appStore.updateUserBaseInfo()
      postParams.file = undefined
      sliderVal.value = 15
      upKey.value++
    } catch (e) {
      Toast.fail('下单失败')
    } finally {
      loading.value = false
    }
  }

  function uploaded(data: any) {
    postParams.file = data.file
    postParams.originalImg = data.originalImg
    if (postParams.file) {
      sliderVal.value = 50
    } else {
      sliderVal.value = 15
    }
  }
</script>
<template>
  <div class="takeOff">
    <AiImgUp :key="upKey" @uploaded="uploaded" />
    <p class="tips"
      >图片不可超过<span>2M</span>，上传间隔时间为<span>60秒</span>，免费次数<span>{{
        userInfo.aiNum
      }}</span
      >次</p
    >
    <!-- <Slider v-model="sliderVal" active-color="#f50d4b" disabled>
      <template #button>
        <div class="custom-button"></div>
      </template>
    </Slider>
    <div class="step">
      <span :class="{ finish: sliderVal >= 15 }">选择照片</span>
      <span :class="{ finish: sliderVal >= 50 }">确认并上传</span>
      <span :class="{ finish: sliderVal > 50 }">一键去衣</span>
    </div> -->
    <button class="up" @click="payShow = true"> 上传 </button>
    <JumpOrder />
    <div class="tipsbox">
      <p class="title">注意事项：</p>
      <p>1.照片只含一名人物</p>
      <p>2.图片不能过暗</p>
      <p>3.图片尽量清晰，否则会出现失败或影响效果</p>
    </div>
    <div class="exp">
      <p class="title">示例</p>
      <div class="pics">
        <img src="/@/assets/ai/exp_takeoff.png" alt="" />
        <img src="/@/assets/ai/exp_takeoffed.png" alt="" />
      </div>
    </div>
    <Popup v-model:show="payShow" teleport="body" position="bottom" round>
      <PayTips :price="price" :loading="loading" @submit="submit" />
    </Popup>
  </div>
</template>
<style lang="less" scoped>
  .takeOff {
    padding: 0 14px;
    .imgUp {
      width: 345px;
      height: 190px;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .tips {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      letter-spacing: 0.38px;
      color: #9b9b9b;
      margin-bottom: 10px;
      span {
        color: #fff;
      }
    }
    .custom-button {
      width: 11px;
      height: 11px;
      border-radius: 5.5px;
      background-color: #000;
    }
    .van-slider--disabled {
      cursor: not-allowed;
      opacity: 1;
    }
    .step {
      width: 345px;
      display: flex;
      justify-content: space-around;
      align-items: center;
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      letter-spacing: 0.38px;
      color: #9b9b9b;
      margin-top: 10px;
      .finish {
        color: #000;
      }
    }
    .up {
      width: 345px;
      height: 37px;
      border-radius: 5px;
      background-color: #7c40ff;
      border: none;
      font-family: PingFangSC;
      font-size: 15px;
      color: #fff;
    }
    .tipsbox {
      text-align: left;
      color: #9b9b9b;
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      .title {
        font-size: 14px;
      }
    }
    .exp {
      font-family: FZLanTingHei-M-GBK-0;
      text-align: left;
      color: #9b9b9b;
      font-size: 12px;
      .title {
        font-size: 14px;
      }
      .pics {
        display: flex;
        justify-content: space-between;

        img {
          width: 175px;

          border-radius: 5px;
        }
      }
    }
  }
</style>
<style lang="less">
  .takeOff {
    .van-image {
      width: 345px;
      height: 190px;
    }
    .addBtn {
      width: 345px;
      height: 190px;
      border-radius: 5px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #212326;
      // border: dashed 1px rgba(255, 255, 255, 0.2);
      .addIcon {
        font-size: 25px;
        color: #ced1d0;
      }
    }
  }
</style>
