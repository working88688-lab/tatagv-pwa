<script lang="ts">
  import { ShareAndSpreadPageEnum, UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'

  export default {
    name: 'VideoTip',
  }
</script>

<script lang="ts" setup>
  import { Overlay, Toast } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { onMounted, ref } from 'vue'

  const props = defineProps<{
    price: number
    videoId: number
    type: number
  }>()

  const emits = defineEmits<{
    (event: 'close'): void
    (event: 'buyed'): void
  }>()

  const router = useRouter()

  async function buyAction() {
    if (appStore.getUserAssets.gold < props.price) {
      Toast.fail({
        message: '余额不足,请充值',
      })
      router.push(UserWalletPageEnum.path)
      return
    }
    await appStore.fetchTranBuyVideo({
      videoId: props.videoId,
    })
    emits('buyed')
  }

  onMounted(() => {
    appStore.fetchUserAssetsInfo()
  })
</script>

<template>
  <Overlay :show="true" @click="emits('close')" :zIndex="9999999">
    <div class="filter"></div>
    <div class="noview">
      <p class="type">
        <span>试看已结束</span>
        <span>{{
          type === 1
            ? '开通会员可观看所有完整版,邀请好友可得会员'
            : '该写真为用户上传的金币视频,购买后永久观看'
        }}</span>
        <span class="actions" v-if="type === 1">
          <RouterLink :to="ShareAndSpreadPageEnum.jump" class="share">邀请好友</RouterLink>
          <RouterLink :to="VipCenterPageEnum.jump" class="openvip">开通会员</RouterLink>
        </span>
        <span class="actions" v-else-if="type === 2">
          <a href="javascript:;" @click="buyAction" class="share">{{ price }}金币购买</a>
        </span>
      </p>
    </div>
  </Overlay>
</template>

<style lang="less" scoped>
  .filter {
    position: absolute;
    filter: blur(10px);
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    z-index: 1;
    backdrop-filter: blur(8px);
  }

  .noview {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    p {
      margin: 0;
      padding-top: 40vh;
      font-size: 14px;
      color: #ffffff;
      z-index: 2;
      text-align: center;

      span {
        display: block;
        margin-bottom: 12px;
        a {
          display: inline-block;
          border-radius: 18px;
          overflow: hidden;
          padding: 6px 12px;
          font-size: 16px;
        }
      }

      span.actions {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;

        .share {
          color: #0c0935;
          background: #fee041;
          margin-right: 12px;
        }

        .openvip {
          background: #b93fff;
          color: #ffffff;
          margin-left: 12px;
        }
      }
    }
  }
</style>
