<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:13:25
 * @LastEditTime: 2023-11-06 14:54:27
 * @LastEditors: zi_qi
 * @Description: 
 * @FilePath: /new_box_app/src/views/ai/aiplayer/index.vue
-->
<template>
  <Page :loading="false" class="view" @click.stop>
    <div id="videoaiiiiiiii" class="xgplayer xgplayer-inactive xgplayer-mobile aixxxxxgplayer">
    </div>
    <div class="back" @click="router.back()"><Icon name="arrow-left" color="#fff" size="25" /></div>
  </Page>
</template>

<script lang="ts">
  import { AIMp4playerPageEnum } from '/@/enums/aiPageEnum'
  import { ref, onMounted, onUnmounted } from 'vue'
  import { Icon, Toast } from 'vant'
  import 'xgplayer'
  import Player, { Events } from 'xgplayer'
  import 'xgplayer/dist/index.min.css'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  export default {
    name: AIMp4playerPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import Page from '/@/layouts/page'
  const playerref = ref()
  const router = useRouter()
  function isAppleDevice() {
    const ua = navigator.userAgent.toLowerCase()
    return /iphone|ipad|phone|Mac/i.test(ua)
  }

  function initPlayer(v: string) {
    playerref.value = new Player({
      id: `videoaiiiiiiii`,
      url: v,
      fluid: true,
      loop: true,
      autoplay: false,
      autoplayMuted: false,
      playsinline: isAppleDevice(),
      fitVideoSize: 'fixWidth',
      // rotate: true,
      // rotateFullscreen: true,
      download: true,
      controls: {
        autoHide: false,
        module: 'bottom',
      },
      play: true,
      // playbackrate: {
      //   hidePortrait: true,
      // },
      fullscreen: false,
      enableVideoDbltouch: false,
    })
    playerref.value.on(Events.USER_ACTION, (info: any) => {
      if (info['action'] === 'download') {
        Toast.loading({ message: '下载请求加载中...', duration: 2000, forbidClick: true })
      }
    })
  }

  onUnmounted(() => {
    if (playerref.value) {
      playerref.value.destroy()
      playerref.value.off(Events.USER_ACTION)
    }
    appStore.commitCurrentAIPlayPath('')
  })
  onMounted(() => {
    const path = appStore.getAICurrentPlayPath
    if (path) {
      initPlayer(path)
    }
  })
</script>

<style lang="less" scoped>
  .view {
    position: relative;
    padding: 0 !important;
    .back {
      position: fixed;
      top: 20px;
      width: 24px;
      left: 10px;
      height: 24px;
      z-index: 1000;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
</style>

<style lang="less">
  .aixxxxxgplayer {
    padding: 0 !important;
    height: calc(100vh - env(safe-area-inset-bottom)) !important;
    .xgplayer-controls {
      height: max-content;
      bottom: calc(env(safe-area-inset-bottom) + 20px) !important;

      .xg-pos {
        left: 0;
      }
    }
  }
</style>
