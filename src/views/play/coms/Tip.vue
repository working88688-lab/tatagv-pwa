<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zhiyin_app/src/views/play/coms/Tip.vue
 * @Date: 2021-11-23 15:58:08
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-02 09:07:42
 * @Description: 
 
-->
<script lang="ts">
  export default {
    name: 'Tip',
  }
</script>

<script lang="ts" setup>
  import { Icon, Toast } from 'vant'

  import { useRouter } from 'vue-router'
  import { ShareAndSpreadPageEnum, UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'
  import { VideoType } from '/@/models/video'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    info: VideoType
    isPlayEnd: boolean
  }>()
  const emits = defineEmits<{
    (event: 'buyed'): void
  }>()
  const router = useRouter()

  const openVip = (v: number) => {
    router.push({
      name: VipCenterPageEnum.name,
      query: {
        t: v === 5 ? 1 : 0,
      },
    })
  }

  const buyAction = async () => {
    if (appStore.getUserAssets.gold < props.info.price) {
      Toast.fail({
        message: '金币不足,购买失败',
      })
      router.push({
        name: UserWalletPageEnum.name,
      })
      return
    }
    await appStore.fetchTranBuyVideo({
      videoId: props.info.videoId,
    })
    emits('buyed')
  }
  function handleSubscrip() {
    router.push({
      path: ShareAndSpreadPageEnum.path,
    })
  }
</script>

<template>
  <section v-if="(isPlayEnd && !info.canWatch) || (!info.canWatch && !info.previewUrl)">
    <div class="back" @click="router.back"> <Icon name="arrow-left" /> </div>
    <div class="ggggold" v-if="info.reasonType === 2">
      <div class="type">试看已结束</div>
      <div class="ttt">该视频为用户上传的金币视频，购买后永久观看</div>
      <div class="btns">
        <div class="share" @click.stop="buyAction">{{ info.price }}金币</div>
      </div>
    </div>
    <div class="ggggold" v-if="info.reasonType === 1 || info.reasonType === 3">
      <div class="type">试看已结束</div>
      <div class="ttt">开通会员观看完整版，邀请好友得会员</div>
      <div class="btns">
        <div class="share" @click.stop="handleSubscrip">邀请好友</div>
        <div class="vip" @click.stop="openVip(2)"> 开通会员 </div>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped>
  section {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    z-index: 500;
    box-sizing: border-box;
    background: rgba(0, 0, 0, 0.6);
    color: #ffffff;
    height: calc(100% - 48px);
    .back {
      position: absolute;
      left: 10px;
      top: 10px;
      font-size: 24px;
      border: none;
      background: none;
      z-index: 999999;
      color: #ffffff;
    }
  }

  .ggggold {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    .ttt {
      font-family: PingFangSC-Medium;
      font-size: 15px;
      color: #ffffff;
      letter-spacing: 0.54px;
      margin-top: 9px;
    }
    .type {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #ffffff;
      letter-spacing: 0.57px;
    }
    .btns {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 20px;
      & > div {
        width: 112px;
      }
      .share {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #0c0935;
        height: 36px;
        background: #fee041;
        border-radius: 18px;
        line-height: 36px;
        text-align: center;
      }
      .vip {
        background: #b93fff;
        border-radius: 18px;
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
        line-height: 36px;
        text-align: center;
        margin-left: 20px;
      }
    }
  }
</style>
