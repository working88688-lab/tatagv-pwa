<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/VipTip/src/index.vue
 * @Date: 2021-10-19 16:57:40
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-09 09:04:41
 * @Description: 
-->
<script lang="ts">
  import { ShareAndSpreadPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'

  export default {
    name: 'VipTip',
  }
</script>

<script lang="ts" setup>
  import { Overlay } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { computed } from 'vue'

  const tipInfo = computed(() => appStore.getPermissionTip)
  const router = useRouter()
  const closeVipTip = () => {
    appStore.commitPermissionTip({ show: false, text: '' })
  }

  const handleToShare = () => {
    router.push({
      path: ShareAndSpreadPageEnum.path,
    })
    closeVipTip()
  }

  function jump2Vip() {
    router.push({
      path: VipCenterPageEnum.path,
    })
    closeVipTip()
  }
</script>

<template>
  <Overlay
    :show="true"
    @click="closeVipTip"
    :teleport="'body'"
    :zIndex="9999999"
    v-if="tipInfo.show"
  >
    <section class="main" @click.stop>
      <div class="ttt">
        <div class="title">
          {{ tipInfo.text }}
        </div>
        <div class="text">{{ tipInfo.msg || '分享或开通会员观看完整版' }}</div>
      </div>
      <div class="actions">
        <!-- <button v-if="tipInfo.msg" class="btn cancle" @click="closeVipTip">取消</button> -->
        <button class="btn share" @click="handleToShare">邀请好友</button>
        <button class="btn open" @click="jump2Vip">开通会员</button>
      </div>
    </section>
  </Overlay>
</template>

<style lang="less" scoped>
  section.main {
    width: 290px;
    min-height: 174px;
    margin: 0 auto;
    margin-top: 28vh;
    overflow: hidden;
    padding-top: 12px;
    padding-bottom: 12px;
    background: url(/@/assets/tip/ic_vip_tip_bg.png) no-repeat;
    background-size: 100% 100%;
    border-radius: 14px;

    .ttt {
      padding: 15px 0 15px 0;
      border-radius: 10px 10px 0 0;

      .title {
        margin-bottom: 12px;
        font-size: 18px;
        color: #fff;
      }
      .text {
        font-size: 15px;
        color: #fff;
      }
    }

    .actions {
      margin: 12px;
      display: grid;
      grid-template: 1fr / 1fr 1fr;
      column-gap: 12px;

      button {
        display: inline-block;
        border-radius: 20px;
        font-size: 15px;
        width: 100%;
        overflow: hidden;
        border: none;
        outline: none;
        line-height: 2.6em;
      }

      button.share {
        background: #fef100;
        color: #0c0935;
      }
      button.open {
        color: #fff;
        background: #b93fff;
      }
    }
  }
</style>
