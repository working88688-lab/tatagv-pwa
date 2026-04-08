<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-21 11:37:57
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import { getClassifyStencil, createAiBoxOrder } from '/@/apiFetchHooks/ai'
  export default {
    name: 'ChangeFace',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Tabs, Tab, Toast, Icon, Uploader, Popup, ImagePreview } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import Image from '/@/components/Pic/index.vue'
  import StencilList from './StencilList.vue'
  import AiImgUp from './AiImgUp.vue'
  import FaceTips from './FaceTips.vue'
  import JumpOrder from './JumpOrder.vue'
  import PayTips from './PayTips.vue'

  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const userAssets = computed(() => appStore.getUserAssets)
  const popShow = ref(false)
  const tipsShow = ref(false)
  const payShow = ref(false)
  const price = ref(0)
  const active = ref(0)
  const loading = ref(false)
  const curStencil = ref<any>(null)
  const postParams = reactive<any>({
    file: null,
    originalImg: undefined,
    stencilId: undefined,
    type: 2,
  })

  const { data: tabsData } = getClassifyStencil(2)

  function chooseStencil(item: any) {
    curStencil.value = item
    postParams.stencilId = item.stencilId
    price.value = item.amount
    popShow.value = true
  }

  async function submit() {
    tipsShow.value = false
    if (!postParams.file) {
      Toast.fail('先上传人脸照片才可以使用')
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
    formParams.append('stencilId', postParams.stencilId)
    loading.value = true
    try {
      const res = await createAiBoxOrder(formParams as any)
      payShow.value = false
      Toast.success('下单成功,请在记录中查看')
      appStore.fetchUserAssetsInfo()
      appStore.updateUserBaseInfo()
    } catch (e) {
      Toast.fail('下单失败')
    } finally {
      loading.value = false
    }
  }

  function uploaded(data: any) {
    postParams.file = data.file
    postParams.originalImg = data.originalImg
  }

  async function preview(event: any) {
    const fdoms = event.currentTarget.parentNode
    const img = fdoms.getElementsByClassName('cover-img')[0]
    const imgSrc = img.getAttribute('data-src')
    ImagePreview({
      images: [imgSrc],
    })
  }
</script>
<template>
  <div class="changeFace">
    <JumpOrder />
    <Tabs v-model:active="active" animated swipeable shrink background="#090219" lineHeight="0">
      <Tab v-for="tab in tabsData" :key="tab.classId">
        <template #title>
          <div class="tabTitle">{{ tab.classTitle }}</div>
        </template>
        <StencilList :type="2" :class-id="tab.classId" @chooseStencil="chooseStencil" />
      </Tab>
    </Tabs>
    <Popup
      v-model:show="popShow"
      teleport="body"
      round
      position="bottom"
      :close-on-click-overlay="false"
    >
      <div v-if="popShow" class="actsPop">
        <header>
          <span>{{ curStencil.stencilName }}</span>
          <img src="/@/assets/ai/ic_close.png" @click="popShow = false" />
        </header>
        <div class="stencilBox" @click.stop="preview($event)">
          <Image :src="curStencil.originalImg" width="" style="width: auto" />
        </div>
        <h3>上传脸部信息</h3>
        <AiImgUp @uploaded="uploaded">
          <div class="addBtn">
            <div class="addIcon">
              <span>示例图</span>
              <img src="/@/assets/ai/ic_face.jpg" class="ico" />
              <span>点此上传</span>
            </div>
          </div>
        </AiImgUp>
        <div class="act">
          <!-- <div class="price"
            >金币价:<span>{{ price }}</span> 免费次数:<span>{{ userInfo.aiNum }}</span></div
          > -->
          <button class="submit" @click="tipsShow = true">
            <div class="price">{{ price }}金币</div>
            <div class="btn">一键换脸</div>
          </button>
        </div>
      </div>
    </Popup>
    <Popup v-model:show="tipsShow" teleport="body" round>
      <FaceTips @close="tipsShow = false" @submit="payShow = true" />
    </Popup>
    <Popup v-model:show="payShow" teleport="body" position="bottom" round>
      <PayTips :price="price" :loading="loading" @submit="submit" />
    </Popup>
  </div>
</template>
<style lang="less" scoped>
  .changeFace {
    padding: 0 14px;
    .list {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 7px;
      ul {
        width: 100%;
        .stencilItem {
          width: 100%;
          margin-bottom: 7px;
          .cover {
            width: 100%;
            min-height: 50px;
            border-radius: 8px;
            overflow: hidden;
          }
          .name {
            width: 100%;
            font-family: FZLanTingHei-M-GBK-0;
            font-size: 13px;
            letter-spacing: 0.41px;
            color: #9b9b9b;
            margin-top: 6px;
            text-align: left;
          }
        }
      }
    }
  }
  .actsPop {
    width: 100%;
    height: 503px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: #111;
    box-sizing: border-box;
    * {
      box-sizing: border-box;
    }
    h3 {
      font-family: PingFangSC;
      font-size: 15px;
      font-weight: 600;
      color: #fff;
      margin: 0;
      margin-bottom: 10px;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      span {
        font-family: FZLanTingHei-M-GBK-0;
        font-size: 14px;
        letter-spacing: 0.44px;
        color: #fff;
      }
      img {
        width: 14.7px;
      }
    }
    .stencilBox {
      width: 100%;
      height: 190px;
      display: flex;
      justify-content: center;
      align-items: center;
      .stencil {
        height: 190px;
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
    .act {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16px;
      // .price {
      //   font-family: FZLanTingHei-M-GBK-0;
      //   font-size: 12px;
      //   letter-spacing: 0.38px;
      //   color: #9b9b9b;
      //   span {
      //     font-size: 18px;
      //     font-weight: 600;
      //     letter-spacing: 0.56px;
      //     color: #9b9b9b;
      //   }
      // }
      .submit {
        width: 100%;
        height: 37px;
        padding: 0;
        border-radius: 5px;
        color: #7c40ff;
        border: solid 1px #7c40ff;
        background: none;
        display: flex;
        align-items: center;
        .price,
        .btn {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .price {
          flex: 1;
        }

        .btn {
          width: 230px;
          height: 100%;
          background-color: #7c40ff;
          color: #fff;
        }
      }
      img {
        width: 96px;
      }
    }
  }
</style>
<style lang="less">
  .changeFace {
    .van-tabs__nav {
      .van-tab {
        font-family: PingFangSC;
        font-size: 12px;
        color: #7b808e;
        .tabTitle {
          // min-width: 55px;
          height: 25px;
          padding: 0 15.5px;
          border-radius: 12.5px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
      .van-tab--active {
        font-weight: 500;
        color: #fff !important;
        .tabTitle {
          background-color: #7c40ff !important;
        }
      }
      .van-tabs__line {
        display: none;
      }
    }
  }
</style>
