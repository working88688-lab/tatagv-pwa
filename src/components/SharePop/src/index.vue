<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zhiyin_app/src/components/SharePop/src/index.vue
 * @Date: 2021-10-19 16:57:40
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-01-17 11:00:47
 * @Description: 
-->
<script lang="ts">
export default {
  name: 'SharePop',
}
</script>

<script lang="ts" setup>
import QrcodeVue from 'qrcode.vue'
import { Image } from '/@/components/Image'
import clipboard from 'clipboard'
import html2canvas from 'html2canvas'
import { Toast } from 'vant'
import { Overlay } from 'vant'
import { appStore } from '/@/store/modules/app'
import { computed, onMounted, ref } from 'vue'
const videoItem = computed<any>(() => appStore.getSharePopVideoItem)
const shareurl = computed<string>(() => appStore.getShareUrl)
const imageWrapper = ref<any>(null)
// const props = defineProps<{
//   video?: VideoType
// }>()

const closeShareTip = () => {
  appStore.commitShareVideo(null)
}

const copy = new clipboard('#copy')
copy.on('success', (e) => {
  Toast.success('复制成功！')
  closeShareTip()
})
copy.on('error', (e) => {
  Toast.fail('复制失败，请重试')
  closeShareTip()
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
  closeShareTip()
}

</script>

<template>

  <Overlay :show="videoItem" @click="closeShareTip" :zIndex="9999999" v-if="videoItem">
    <div class="container" @click="closeShareTip">
      <main ref="imageWrapper">
        <div class="name" @click.stop="">
          <div class="avatar">
            <img src="/@/assets/wonderful/icon.png" alt="">
          </div>
          <div class="video-name">{{ videoItem.title }}</div>
        </div>
        <div class="cover" @click.stop="">
          <Image :src="videoItem.coverImg.length ? videoItem.coverImg[0] : ''" />
          <div class="icon">
            <img src="/@/assets/wonderful/play_btn.png" alt="">
          </div>
        </div>
        <section @click.stop="">
          <div class="code-container">
            <QrcodeVue :value="shareurl" class="code" :size="105" />
          </div>
          <div class="info">
            <div>扫描二维码</div>
            <div>下载APP立即观看</div>
            <div class="tip">若二维码无法打开请输入网址</div>
            <div>{{ shareurl.split('?p=')[0] }}</div>
          </div>
        </section>

        <div class="btns">
          <div @click.stop="saveImg('save.jpg')">保存图片分享</div>
          <div id="copy" :data-clipboard-text="shareurl">复制链接分享</div>
        </div>
      </main>
    </div>
  </Overlay>>
  <!-- </Popup> -->
</template>

<style lang="less" scoped>
.container {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;



  main {
    width: 300px;
    padding: 15px;
    background-color: white;
    border-radius: 12px;

    .name {
      width: 100%;
      height: 50px;
      display: flex;
      align-items: center;

      .avatar {
        height: 50px;
        width: 50px;
        border-radius: 25px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
        }
      }

      .video-name {
        margin-left: 10px;
        flex: 1;
        max-height: 50px;
        text-align: left;
        font-size: 15px;
        color: #333333;
        font-weight: bold;
      }
    }

    .cover {
      margin-top: 12px;
      height: 177px;
      border-radius: 8px;
      overflow: hidden;
      position: relative;

      .icon {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;

        img {
          width: 40px;
          height: 40px;
        }
      }
    }

    section {
      height: 105px;
      width: 100%;
      margin-top: 15px;
      display: flex;
      align-items: center;

      .code-container {
        width: 105px;
        height: 105px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .info {
        margin-left: 12px;
        flex: 1;
        height: 105px;
        padding: 10px 0;

        div {
          text-align: left;
          font-size: 14px;
          font-weight: bold;
          margin-top: 3px;
        }

        .tip {
          font-size: 13px;
          color: #666666;
        }
      }
    }

    .btns {
      height: 38px;
      margin: 0 auto;
      margin-top: 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;


      div {
        width: 136px;
        height: 38px;
        border-radius: 19px;
        line-height: 38px;
        font-size: 16px;
        font-weight: bold;
        color: #000;
        background-color: rgb(251, 201, 28);
        text-align: center;
      }
    }
  }
}
</style>
