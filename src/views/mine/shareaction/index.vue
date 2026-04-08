<!--
  * @Author: wangdazhuang
  * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-03-08 19:53:31
 * @LastEditors: wangdazhuang
  * @Description: 
 * @FilePath: /nantong_app/src/views/mine/shareaction/index.vue
 -->
<template>
  <Page :loading="false" class="view">
    <section>
      <div class="empty"></div>
      <div class="code-container">
        <QrcodeVue :value="link" class="code" :size="105" />
      </div>
      <div class="invite-code">我的邀请码：{{ userInfo.inviteCode }}</div>
      <div class="btns">
        <div class="item" id="copy" :data-clipboard-text="link">
          <img src="/@/assets1/mine/share/copy.png" alt="">
        </div>
        <div class="item" @click="showsave = true">
          <img src="/@/assets1/mine/share/save.png" alt="">
        </div>
      </div>
    </section>

    <div class="tip1"></div>
    <div class="tip2" @click="router.push({ path: ShareRulePageEnum.path })"></div>
    <div class="tab_back" @click="router.back()">
      <div class="back_img">
        <Icon name="arrow-left" :color="'#fff'" />
      </div>
    </div>
    <span class="record" @click="router.push({ path: MineSpreadPageEnum.path })">推广记录</span>
  </Page>
  <Popup v-model:show="showsave" position="center" :round="true"
    :style="{ height: '568px', overflow: 'hidden', background: 'none' }" teleport="#app">
    <div class="save-container" v-show="showsave" ref="imageWrapper">
      <div class="code-view">
        <QrcodeVue :value="link" class="code" :size="85" />
      </div>
      <div class="txt">
        <span class="title">我的邀请码：</span>
        <span class="value">{{ userInfo.inviteCode }}</span>
      </div>

    </div>
  </Popup>
</template>
 
<script lang="ts">
import { ShareActionPageEnum, MineSpreadPageEnum, ShareRulePageEnum } from '/@/enums/pageEnum'
import { appStore } from '/@/store/modules/app'
export default {
  name: ShareActionPageEnum.name,
}
</script>
 
<script lang="ts" setup>
import { computed, ref, onMounted, watch } from 'vue'
import Page from '/@/layouts/page'
import {
  fetchShareUrl,
} from '/@/apiFetchHooks/account/index'
import { Icon, Toast, Popup } from 'vant'
import { useRouter } from 'vue-router'
import QrcodeVue from 'qrcode.vue'
import clipboard from 'clipboard'
import html2canvas from 'html2canvas'
const router = useRouter()
const userInfo = computed(() => appStore.getUserInfoState)
const shareCode = ref('')
const link = ref('')
const imageWrapper = ref<any>(null)
const showsave = ref(false)

watch(
  () => showsave.value,
  (v) => {
    if (v === true) {
      setTimeout(() => {
        saveImg('save.jpg')
      }, 1);
    }
  },
  {
    deep: true,
  }
)


const getLink = async () => {
  const res = await fetchShareUrl()
  link.value = (res as any).url
  shareCode.value = link.value.split('p=')[1]
}
const copy = new clipboard('#copy')
copy.on('success', (e) => {
  Toast.success('复制成功！')
})
copy.on('error', (e) => {
  Toast.fail('复制失败，请重试')
})
const saveImg = async (name: any) => {
  const canvas = await html2canvas(imageWrapper.value, {
    logging: false,
    allowTaint: true,
    scale: window.devicePixelRatio,
    scrollY: 0,
    scrollX: 0,
    useCORS: true,
    backgroundColor: '#ffffff',
  })
  let imgUrl = canvas.toDataURL('image/png')
  let tempLink = document.createElement('a')
  tempLink.style.display = 'none'
  tempLink.href = imgUrl
  tempLink.setAttribute('download', name)
  if (typeof tempLink.download === 'undefined') {
    tempLink.setAttribute('target', '_blank')
  }
  document.body.appendChild(tempLink)
  tempLink.click()
  document.body.removeChild(tempLink)
  window.URL.revokeObjectURL(imgUrl)
  showsave.value = false
}

onMounted(() => {
  getLink()
})
</script>
 
<style lang="less" scoped>
.view {
  position: relative;
  padding-top: 70px;
  height: 100vh;
  width: 100vw;
  background: url('/@/assets1/mine/share/view_bg.png') no-repeat;
  background-size: 100% 100%;


  section {
    width: 328px;
    height: 351px;
    margin: 0 auto;
    background: url('/@/assets1/mine/share/share_bg.png') no-repeat;
    background-size: 100% 100%;
    position: relative;

    .empty {
      height: 112px;
    }

    .code-container {
      width: 112px;
      height: 112px;
      margin: 0 auto;
      background: #FFFFFF;
      border-radius: 3px;
      display: flex;
      justify-content: center;
      align-items: center;

      .code {
        width: 105px;
        height: 105px;
      }
    }

    .invite-code {
      margin-top: 12px;
      font-size: 14px;
      color: #D2D2D2;
      text-align: center;
    }

    .btns {
      position: absolute;
      left: 5%;
      width: 90%;
      height: 36px;
      bottom: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .item {
        width: 137px;
        height: 36px;

        img {
          width: 100%;
          height: 100%;
        }
      }
    }
  }

  .tip1 {
    width: 323px;
    height: 147px;
    margin-left: calc(50vw - 164px);
    margin-top: 20px;
    background: url('/@/assets1/mine/share/share_tip1.png') no-repeat;
    background-size: 100% 100%;
  }

  .tip2 {

    width: 101px;
    height: 14px;
    margin-left: calc(50vw - 164px);
    margin-top: 15px;
    background: url('/@/assets1/mine/share/share_tip_btn.png') no-repeat;
    background-size: 100% 100%;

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

  .record {
    position: fixed;
    right: 3%;
    z-index: 999;
    top: 15px;
    font-size: 14px;
    color: #FFFFFF;
  }
}

.save-container {
  width: 320px;
  height: 560px;
  margin: 0 auto;
  background: url('/@/assets1/mine/share/save_bg.jpg') no-repeat;
  background-size: 100% 100%;
  position: relative;

  .code-view {
    position: absolute;
    right: 5%;
    bottom: 40px;
    width: 90px;
    height: 90px;
    overflow: hidden;
    background: #FFFFFF;
    border-radius: 3px;
    display: flex;
    justify-content: center;
    align-items: center;

    .code {
      width: 85px;
      height: 85px;
    }
  }

  .txt {
    position: absolute;
    left: 5%;
    bottom: 45px;
    height: 20px;
    display: flex;
    align-items: center;

    span {
      display: block;
      margin-right: 3px;
      text-align: left;
    }

    font-size: 18px;
    font-weight: bold;

    .title {
      color: white;
    }

    .value {
      color: #000;
    }

  }
}
</style>
 