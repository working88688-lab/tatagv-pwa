<!--
 * @Author: lichunfeng
 * @Date: 2023-03-02 14:59:12
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-09 10:03:36
 * @Description: 
-->
<script lang="ts">
  import { computed, ref } from 'vue'
  import { VideoPosterPageEnum, ApplyBloggerPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'
  export default {
    name: 'PostPop',
  }
</script>
<script setup lang="ts">
  import { Sticky, Popup } from 'vant'

  const emits = defineEmits<{
    (event: 'close'): void
  }>()

  const router = useRouter()
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const money = ref(Math.floor(Math.random() * 5 + 1))

  function handleRelease() {
    emits('close')
    if (!vipStatus.value) {
      appStore.commitPermissionTip({
        show: true,
        text: '抱歉，您还不可以发片哦',
        msg: '开通会员发片赚钱哦',
      })
      return
    }
    router.push(VideoPosterPageEnum.jump)
  }

  function applyBlogger() {
    emits('close')
    router.push(ApplyBloggerPageEnum.jump)
  }
</script>
<template>
  <div class="popContainer">
    <img src="/@/assets/sys/ic_post_close.png" class="close" @click="emits('close')" />
    <img src="/@/assets/sys/ic_post_bg.png" alt="" class="bg" />
    <section>
      <div class="blogers">
        <img src="/@/assets/sys/ic_blogers.png" alt="" />
        <span>昨日加入的博主已累计收益达{{ money }}万元</span>
      </div>
      <p
        >发片赚钱<span><b>上传长视频</b>联系客服开通UP后台操作哦</span></p
      >
      <div class="actions">
        <button @click="applyBlogger"><img src="/@/assets/sys/ic_post_sell.png" alt="" /></button>
        <button @click="handleRelease">
          <img src="/@/assets/sys/ic_post_short.png" alt="" />
        </button>
      </div>
    </section>
  </div>
</template>
<style lang="less" scoped>
  .popContainer {
    margin: 20px auto;
    width: 360px;
    position: relative;
    display: flex;
    justify-content: center;
    .close {
      position: absolute;
      width: 14px;
      top: -20px;
      right: 0;
    }
    .bg {
      width: 100%;
    }
    section {
      position: absolute;
      top: 21px;
      display: flex;
      flex-direction: column;
      align-items: start;
      .blogers {
        display: flex;
        align-items: center;
        font-family: PingFangSC-Regular;
        font-size: 11px;
        color: #ffffff;
        letter-spacing: 0;
        img {
          height: 29px;
          margin-right: 10px;
        }
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #ffffff;
        letter-spacing: 0;
        span {
          font-family: PingFangSC-Regular;
          font-size: 10px;
          color: rgba(255, 255, 255, 0.7);
          letter-spacing: 0;
          text-align: center;
          line-height: 14px;
        }
        b {
          color: #137fff;
        }
      }
      .actions {
        width: 326px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        button {
          padding: 0;
          width: 157px;
          height: 87px;
          border: none;
          border-radius: 8px;
          overflow: hidden;
          background: #ddecff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          box-sizing: border-box;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
</style>
