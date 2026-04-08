<!--
 * @Author: lichunfeng
 * @Date: 2023-03-02 14:59:12
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-09 10:08:30
 * @Description: 
-->
<script lang="ts">
  import { computed, ref } from 'vue'
  import { VideoPosterPageEnum, ApplyBloggerPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'
  export default {
    name: 'Search',
  }
</script>
<script setup lang="ts">
  import { Sticky, Popup } from 'vant'
  import { SearchPageEnum } from '/@/enums/pageEnum'
  import PostPop from './PostPop.vue'
  const router = useRouter()
  const popShow = ref(false)
  const money = ref(Math.floor(Math.random() * 5 + 1))
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  function handleSearch() {
    router.push({
      path: SearchPageEnum.path,
    })
  }
  function handleRelease() {
    popShow.value = false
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
    popShow.value = false
    router.push(ApplyBloggerPageEnum.jump)
  }
</script>
<template>
  <Sticky>
    <div class="tttt">
      <div class="btns">
        <div class="search" @click="handleSearch">
          <img src="/@/assets/home/ic_search.png" alt="" />
          <span>请输入搜索内容</span>
        </div>
        <div class="fb" @click="popShow = true">发片赚钱</div>
      </div>
    </div>
  </Sticky>
  <Popup
    v-model:show="popShow"
    position="bottom"
    teleport="body"
    round
    :style="{ background: 'none' }"
  >
    <PostPop @close="popShow = false" />
  </Popup>
</template>
<style lang="less" scoped>
  .tttt {
    width: 400px;
    height: 50px;
    background-image: linear-gradient(270deg, #ad54ae 0%, #5265b0 100%);
    position: relative;
    .btns {
      width: 372px;
      display: flex;
      position: absolute;
      bottom: 10px;
      left: 14px;
      .search {
        width: 277px;
        height: 30px;
        background: #eee2f1;
        border-radius: 15px;
        display: flex;
        align-items: center;
        img {
          width: 16px;
          margin: 0 11px 0 12px;
        }
        span {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #ac5dff;
          letter-spacing: 0;
        }
      }
      .fb {
        width: 83px;
        height: 30px;
        background: #f2d351;
        border-radius: 15px;
        line-height: 30px;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #b846f5;
        letter-spacing: 0;
        margin-left: 12px;
      }
    }
  }
</style>
