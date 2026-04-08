<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-21 10:42:50
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import { customizeStencil, newCreateAiBoxOrder } from '/@/apiFetchHooks/ai'
  export default {
    name: 'CustomerChange',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Toast, Icon, Uploader, Popup } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import AiImgUp from './AiImgUp.vue'
  import JumpOrder from './JumpOrder.vue'
  import PayTips from './PayTips.vue'

  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const userAssets = computed(() => appStore.getUserAssets)
  const payShow = ref(false)
  const loading = ref(false)
  const aiEntranceConfig = computed(() => appStore.getAiEntranceConfig)
  const price = computed(() => aiEntranceConfig.value?.rcPrice)
  const upKey = ref(0)
  const postParams = reactive<any>({
    file: null,
    originalImg: undefined,
    orderNo: undefined,
    type: 4,
  })

  async function submit() {
    if (!postParams.file) {
      Toast.fail('先上传人脸照片才可以使用')
      return
    }
    if (!postParams.orderNo) {
      Toast.fail('请先完成模板图片上传')
      return
    }
    if (userAssets.value.gold < price.value && !userInfo.value.aiNum) {
      appStore.commitChangeIsViewGoldCoinTip(true)
      return
    }
    const formParams = new FormData()
    formParams.append('file', postParams.file)
    // formParams.append('originalImg', postParams.originalImg)
    formParams.append('type', postParams.type)
    formParams.append('orderNo', postParams.orderNo)
    loading.value = true
    try {
      const res = await newCreateAiBoxOrder(formParams as any)
      payShow.value = false
      Toast.success('下单成功,请在记录中查看')
      appStore.fetchUserAssetsInfo()
      appStore.updateUserBaseInfo()
      postParams.file = undefined
      postParams.orderNo = undefined
      upKey.value++
    } catch (e) {
      Toast.fail('下单失败')
    } finally {
      loading.value = false
    }
  }

  function uploaded(data: any) {
    // postParams.originalImg = data.originalImg
    postParams.orderNo = data.orderNo
  }

  function faceUploaded(data: any) {
    postParams.file = data.file
  }
</script>
<template>
  <div class="takeOff">
    <h3>上传您需要换脸的图片</h3>
    <div class="upbox">
      <AiImgUp :type="4" @uploaded="uploaded" />
      <div
        v-if="userAssets.gold < price && !userInfo.aiNum"
        class="msk"
        @click.stop="appStore.commitChangeIsViewGoldCoinTip(true)"
      ></div>
    </div>
    <JumpOrder />
    <div class="exp">
      <h3>上传脸部图片</h3>
      <div class="faceBox">
        <AiImgUp @uploaded="faceUploaded">
          <div class="addBtn">
            <div class="addIcon">
              <span>示例图</span>
              <img src="/@/assets/ai/ic_face.jpg" class="ico" />
              <span>点此上传</span>
            </div>
          </div>
        </AiImgUp>
        <div
          v-if="!postParams.orderNo"
          class="msk"
          @click.stop="Toast.fail('请先完成模板图片上传')"
        ></div>
      </div>
    </div>
    <button class="submit" @click="payShow = true">上传</button>
    <div class="tipsbox">
      <h3>注意事项：</h3>
      <p>1.照片只含一名人物</p>
      <p>2.图片不能过暗</p>
      <p>3.图片尽量清晰，否则会出现失败或影响效果</p>
    </div>
    <!-- <div class="act">
      <div class="price"
        >金币价:<span>{{ price }}</span> 免费次数:<span>{{ userInfo.aiNum }}</span></div
      >
      <img src="/@/assets/ai/ic_submit.png" alt="" @click="payShow = true" />
    </div> -->
    <Popup v-model:show="payShow" teleport="body" position="bottom" round>
      <PayTips :price="price" :loading="loading" @submit="submit" />
    </Popup>
  </div>
</template>
<style lang="less" scoped>
  .takeOff {
    padding: 0 14px;
    h3 {
      font-family: PingFangSC;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 0.5px;
      color: #9b9b9b;
      text-align: left;
    }
    .upbox {
      position: relative;
      .msk {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
      }
    }
    .tips {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      letter-spacing: 0.38px;
      color: #9b9b9b;
      margin-bottom: 10px;
      span {
        color: #f50d4b;
      }
    }
    .custom-button {
      width: 11px;
      height: 11px;
      border-radius: 5.5px;
      background-color: #7c40ff;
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
        color: #ff950c;
      }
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
      .faceBox {
        position: relative;
        .msk {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 10;
        }
      }
    }
    .submit {
      width: 345px;
      height: 37px;
      border-radius: 5px;
      background-color: #7c40ff;
      font-family: PingFangSC;
      font-size: 15px;
      color: #fff;
      margin-top: 10px;
      border: none;
    }
    .act {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      .price {
        font-family: FZLanTingHei-M-GBK-0;
        font-size: 12px;
        letter-spacing: 0.38px;
        color: #333;
        span {
          font-size: 18px;
          font-weight: 600;
          letter-spacing: 0.56px;
          color: #9b9b9b;
        }
      }
      img {
        width: 96px;
      }
    }
    .addBtn {
      width: 345px;
      height: 190px;
      border-radius: 5px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #212326;
      .addIcon {
        display: flex;
        flex-direction: column;
        align-items: center;
        font-family: PingFangSC;
        font-size: 13px;
        font-weight: 600;
        color: #9b9b9b;
        .ico {
          width: 72px;
          height: 72px;
          margin: 6px;
        }
        span:first-child {
          opacity: 0.7;
        }
      }
    }
  }
</style>
<style lang="less"></style>
