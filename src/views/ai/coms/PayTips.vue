<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-21 11:41:46
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PayTips',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Toast, Icon, Uploader, Popup } from 'vant'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    price: number
    loading?: boolean
  }>()

  const emits = defineEmits<{
    (event: 'submit'): void
  }>()

  const userAssets = computed(() => appStore.getUserAssets)
  const userInfo = computed(() => appStore.getUserInfoState)

  function submit() {
    if (props.loading) {
      return
    }
    emits('submit')
  }
</script>
<template>
  <div class="payTips">
    <h3>支付提示</h3>
    <div class="tips"
      >{{ userInfo.aiNum ? '免费解锁' : `撩她需要支付${price}金币，确认支付吗？` }}
    </div>
    <div class="price">{{ price }}金币</div>
    <div class="myGold">金币余额:{{ userAssets.gold }}</div>
    <button class="ok" :disabled="loading" @click="submit">{{
      loading ? '提交中' : '确定'
    }}</button>
  </div>
</template>
<style lang="less" scoped>
  .payTips {
    width: 100%;
    height: 285px;
    padding: 28px 33px;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;

    h3 {
      font-family: PingFangSC;
      font-size: 18px;
      font-weight: 600;
      color: #000;
      margin: 0;
      margin-bottom: 10px;
    }
    .tips {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 14px;
      letter-spacing: 0.44px;
      color: #333;
    }
    .price {
      font-family: PingFangSC;
      font-size: 26px;
      font-weight: 600;
      color: #9b9b9b;
    }
    .myGold {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 14px;
      letter-spacing: 0.44px;
      color: #333;
    }
    .ok {
      width: 295px;
      height: 48px;
      object-fit: contain;
      border-radius: 24px;
      background-color: #7c40ff;
      font-family: PingFangSC;
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 0.89px;
      color: #fff;
      border: none;
    }
  }
</style>
