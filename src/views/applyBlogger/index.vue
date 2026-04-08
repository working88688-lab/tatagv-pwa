<!--
 * @Author: lichunfeng
 * @Date: 2021-10-25 20:52:51
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-09 09:50:49
 * @Description: 
-->
<template>
  <Page :loading="false" class="postPage">
    <header>
      <button class="back" @click="back">
        <Icon name="arrow-left" />
        <!-- <span>返回</span> -->
      </button>
    </header>
    <section>
      <img src="/@/assets/sys/ic_bloger_info_bg.jpg" alt="" class="bg" />
      <div class="actions">
        <button @click="toShare"><img src="/@/assets/sys/ic_invite.jpg" alt="" /></button>
        <button @click="apply"><img src="/@/assets/sys/ic_be_blogger.jpg" alt="" /></button>
      </div>
    </section>
  </Page>
</template>

<script lang="ts">
  import { useRouter } from 'vue-router'
  import {
    ApplyBloggerPageEnum,
    ShareAndSpreadPageEnum,
    VideoPosterPageEnum,
  } from '/@/enums/pageEnum'

  export default {
    name: ApplyBloggerPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed } from 'vue'
  import { Uploader, Toast, Popup, Icon, Switch } from 'vant'
  import Page from '/@/layouts/page'
  import { appStore } from '/@/store/modules/app'

  const router = useRouter()
  const popShow = ref(false)
  const vipStatus = computed(() => appStore.getUserIsVipStatus)

  const toShare = () => {
    router.push(ShareAndSpreadPageEnum.jump)
  }

  const apply = () => {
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

  const back = () => {
    router.back()
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  button {
    background: none;
    border: none;
  }
  .postPage {
    width: 100%;
    max-height: 100vh;
    position: relative;
    header {
      width: 100%;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      z-index: 10;
      .back {
        padding: 5px 10px;
        position: absolute;
        left: 10px;
        color: #fff;
      }
    }
    section {
      width: 100%;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      overflow: auto;
      .bg {
        width: 100%;
      }
      .actions {
        width: 100%;
        position: absolute;
        bottom: 50px;
        display: flex;
        justify-content: center;
        align-items: center;
        button {
          width: 145px;
          img {
            width: 100%;
          }
        }
        button:first-child {
          margin-right: 15px;
        }
      }
    }
  }
</style>
