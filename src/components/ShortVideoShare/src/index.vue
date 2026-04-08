<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/ShortVideoShare/src/index.vue
 * @Date: 2021-10-19 16:57:40
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-21 16:19:38
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ShortVideoSharePop',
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
  const videoItem = computed<any>(() => appStore.getShortVideoSharePopVideoItem)
  const shareurl = computed<string>(() => appStore.getShareUrl)

  const imageWrapper = ref<any>(null)
  const closeShareTip = () => {
    appStore.commitShortVideoShareVideo(null)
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
      <main ref="imageWrapper" @click.stop="">
        <div class="name">
          <div class="avatar">
            <img src="/@/assets/wonderful/icon.png" alt="" />
          </div>
          <div class="video-name">{{ videoItem.title }}</div>
        </div>
        <div class="cover">
          <Image :src="videoItem.coverImg.length ? videoItem.coverImg[0] : ''" />
          <div class="icon">
            <img src="/@/assets/wonderful/play_btn.png" alt="" />
          </div>
          <section>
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
        </div>
      </main>
      <div class="btns">
        <div @click.stop="saveImg('save.jpg')">保存图片分享</div>
        <div id="copy" :data-clipboard-text="shareurl">复制链接分享</div>
      </div>
    </div> </Overlay
  >>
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
      width: 320px;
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
        height: 424px;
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

        section {
          position: absolute;
          width: 95%;
          left: 2.5%;
          bottom: 12px;
          height: 105px;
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
            background: rgba(12, 12, 12, 0.55);
            border-radius: 6px;
            margin-left: 12px;
            flex: 1;
            height: 100px;
            padding: 0 12px;

            div {
              text-align: left;
              font-size: 14px;
              font-weight: bold;
              margin-top: 1px;
              color: white;
            }

            .tip {
              font-size: 13px;
              color: rgba(255, 255, 255, 0.7);
            }
          }
        }
      }
    }

    .btns {
      height: 38px;
      width: 330px;
      margin: 0 auto;
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      div {
        width: 155px;
        height: 48px;
        border-radius: 24px;
        line-height: 48px;
        font-size: 16px;
        font-weight: bold;
        color: #ffffff;
        background-color: #f5008d;
        text-align: center;
      }
    }
  }
</style>
