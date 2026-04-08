<script lang="ts">
  export default {
    name: 'Ann',
  }
</script>

<script lang="ts" setup>
  import { computed, onMounted } from 'vue'
  import { appStore } from '/@/store/modules/app'

  const emits = defineEmits(['close'])

  const announcement = computed(() => appStore.getAnnouncement)

  function translateHtml(msg: string) {
    const reg = /((http|https):\/\/[-A-Za-z0-9+&@#()/%?=~_|!:,.;]+[-A-Za-z0-9+&@#()/%=~_|])/g
    const link = msg.replace(
      reg,
      `<span  style='color:#ffb102;text-decoration:underline; cursor: pointer;' onclick=getDownLoad('$1')>$1</span>`
    )
    return link
  }

  // function openAnn() {
  //   emits('close')
  //   if (announcement.value?.appCenterUrl) {
  //     window.open(announcement.value?.appCenterUrl, '_blank')
  //     return
  //   }
  //   if (announcement.value?.annJumpUrl) {
  //     window.open(announcement.value?.appCenterUrl, '_blank')
  //     return
  //   }
  // }

  function closeAnn() {
    emits('close')
  }

  onMounted(() => {
    //@ts-ignore
    window.getDownLoad = (url: string) => {
      window.open(url)
    }
  })
</script>

<template>
  <article
    class="ann"
    @click.stop="emits('close')"
    v-if="announcement && announcement.annPlatform !== 2"
  >
    <main class="ann-content" @click.stop>
      <header class="title">系统公告</header>
      <div class="content" v-html="translateHtml(announcement?.content ?? '')"> </div>
      <footer>
        <div class="btn" @click="closeAnn"> 立即体验 </div>
      </footer>
      <!-- <div class="closebtn" @click="closeAnn"> <img src="/@/assets/close.png" alt="" /></div> -->
    </main>
  </article>
</template>
<style lang="less" scoped>
  .ann {
    position: relative;
    height: 100%;
  }

  main.ann-content {
    position: relative;
    border-radius: 24px 26px 24px 24px;
    overflow: hidden;
    width: 90vw;
    min-height: 40vh;
    max-height: 70vh;
    // height: 60vh;

    margin: 15vh auto 0;
    // margin-top: calc(calc(90vh - 60vh) / 2);
    background: #222223;
    overflow: hidden;
    display: grid;
    grid-template: auto 1fr auto / 1fr;
    padding-bottom: 12px;
  }

  .title {
    font-family: PingFangSC;
    font-size: 22px;
    font-weight: 600;
    color: #fff;
    padding: 10px 0;
  }
  .content {
    margin: 0 auto;
    font-family: PingFangSC;
    font-size: 14px;
    color: #8e8e93;
    text-align: left;
    white-space: pre-wrap;
    padding: 0 26px;
  }
  footer {
    margin: 10px 50px 0;
    text-align: center;
    background-image: linear-gradient(to right, #dd0202, #790808);
    border-radius: 20px;
    font-family: PingFangSC;
    font-size: 15px;
    font-weight: 500;
    color: #fff;
    letter-spacing: 0.83px;
    line-height: 40px;
  }
  // .closebtn {
  //   position: absolute;
  //   width: 25px;
  //   height: 25px;
  //   top: -12px;
  //   right: -12.5px;
  //   img {
  //     width: 100%;
  //     height: 100%;
  //   }
  // }
</style>
