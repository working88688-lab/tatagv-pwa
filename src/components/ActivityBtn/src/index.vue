<!--
 * @Author: zi_qi
 * @Date: 2022-06-16 17:49:51
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-08 22:07:22
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ActivityBtn',
  }
</script>
<script setup lang="ts">
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { CommunityPageEnum } from '/@/enums/pageEnum'
  import { appStore } from '/@/store/modules/app'

  const router = useRouter()
  const noticeNotReadNum = computed(() => appStore.getUserInfoState.noticeNotReadNum)
  const jump = () => {
    router.push(CommunityPageEnum.jump)
  }
</script>
<template>
  <div class="activity" @click="jump">
    <div class="icon">
      <img src="/@/assets/home/ic_sqhd.png" alt="" />
    </div>
    <div class="title">社区活动</div>
    <div class="dian" v-if="noticeNotReadNum"></div>
  </div>
</template>
<style lang="less" scoped>
  .activity {
    width: 80px;
    height: 23px;
    background: rgba(0, 0, 0, 0.04);
    border: 1px solid #ffffff;
    border-radius: 11.5px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    .dian {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #e50914;
      position: absolute;
      top: -3px;
      right: -4px;
    }
    .icon {
      width: 15px;
      height: 15px;
      margin: 0 2px 2px 0;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .title {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #fff;
      letter-spacing: 0;
    }
  }
</style>
