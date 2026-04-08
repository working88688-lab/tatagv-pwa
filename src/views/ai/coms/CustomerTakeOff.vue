<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-21 10:39:32
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { createAiBoxOrder } from '/@/apiFetchHooks/ai'
  export default {
    name: 'CustomerTakeOff',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Toast, Icon, Popup } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import AiImgUp from './AiImgUp.vue'
  import PayTips from './PayTips.vue'

  const router = useRouter()
  const userAssets = computed(() => appStore.getUserAssets)
  const payShow = ref(false)
  const aiEntranceConfig = computed(() => appStore.getAiEntranceConfig)
  const price = computed(() => aiEntranceConfig.value.rcPrice)
  const sliderVal = ref(15)
  const loading = ref(false)
  const postParams = reactive<any>({
    file: null,
    originalImg: undefined,
    type: 1,
  })

  async function submit() {
    if (!postParams.file) {
      Toast.fail('请先完成图片上传')
      return
    }
    if (userAssets.value.gold < price.value) {
      appStore.commitChangeIsViewGoldCoinTip(true)
      return
    }
    const formParams = new FormData()
    formParams.append('file', postParams.file)
    formParams.append('originalImg', postParams.originalImg)
    formParams.append('type', postParams.type)
    loading.value = true
    try {
      const res = await createAiBoxOrder(formParams as any)
      sliderVal.value = 100
      payShow.value = false
      Toast.success('下单成功,请在记录中查看')
      appStore.fetchUserAssetsInfo()
    } catch (e) {
      Toast.fail('下单失败')
    } finally {
      loading.value = false
    }
  }

  function uploaded(data: any) {
    postParams.file = data.file
    postParams.originalImg = data.originalImg
    if (postParams.file) {
      sliderVal.value = 50
    } else {
      sliderVal.value = 15
    }
  }
</script>
<template>
  <div class="takeOff"> 正在开发中... </div>
</template>
<style lang="less" scoped>
  .takeOff {
    color: #9b9b9b;
    padding-top: 20px;
  }
</style>
