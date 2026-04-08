<script lang="ts">
  export default {
    name: 'BuyTip',
  }
</script>

<script lang="ts" setup>
  import { Overlay, Toast } from 'vant'
  import { computed } from 'vue'
  import { useFetchBuyVideo } from '/@/apiFetchHooks/sys/tran'
  import { VideoType } from '/@/models/video'
  import { appStore } from '/@/store/modules/app'
  const gold = computed(() => appStore.getUserAssets.gold)
  const { run: runBuy } = useFetchBuyVideo()
  const props = defineProps<{
    video: VideoType
    show: boolean
  }>()
  const emits = defineEmits<{
    (event: 'close'): void
  }>()
  const isShow = computed(() => props.show)

  const closeVipTip = () => {
    emits('close')
  }
  const buy = async () => {
    if (gold.value >= props.video.price) {
      await runBuy({ videoId: props.video.videoId })
      Toast('购买成功')
      appStore.fetchUserAssetsInfo()
    } else {
      closeVipTip()
      appStore.commitChangeIsViewGoldCoinTip(true)
    }
    closeVipTip()
  }
  const handleToSub = () => {
    console.log('订阅', props.video.studioId)
    closeVipTip()
  }
</script>

<template>
  <Overlay :show="isShow" @click="closeVipTip" :zIndex="9999999">
    <section @click.stop>
      <div class="info"> 本视频需付费观看 </div>
      <div class="icon">
        <img src="/@/assets/tip/ic_vip.png" alt="" />
      </div>
      <div class="as">
        <div class="c" @click="handleToSub">去订阅</div>
        <div class="o" @click="buy">{{ video.price }}.0钻石购买</div>
      </div>
    </section>
  </Overlay>
</template>

<style lang="less" scoped>
  section {
    width: 310px;
    height: 304px;
    margin: 0 auto;
    margin-top: 26vh;
    background: #111111;
    border-radius: 12px;
    .info {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #ffffff;
      letter-spacing: 0;
      padding: 28px 0 15px 0;
    }
    .icon {
      width: 150px;
      height: 140px;
      margin: 0 auto;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .as {
      width: 90%;
      margin: 40px auto 0;
      display: flex;
      justify-content: space-around;

      .c {
        background: #262626;
        border-radius: 20.5px;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0.89px;
        width: 120px;
        height: 41px;
        line-height: 41px;
      }

      .o {
        background: #cc3648;
        border-radius: 20.5px;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0.89px;
        width: 120px;
        height: 41px;
        line-height: 41px;
      }
    }
  }
</style>
