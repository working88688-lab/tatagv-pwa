<!--
 * @Author: zi_qi
 * @Date: 2021-12-28 14:01:14
 * @LastEditors: wdz
 * @LastEditTime: 2026-02-03 11:18:22
 * @Description: 
-->
<script lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { ActivityIframePageEnum, UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'
  import { adStore } from '/@/store/modules/ads'

  export default {
    name: ActivityIframePageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'

  const router = useRouter()
  const src = computed(() => adStore.getactivityUrl)

  const iframe1 = ref()
  function getIframeMessage(e: any) {
    const data = e.data
    switch (data) {
      case 'vip':
        router.push({ path: VipCenterPageEnum.path })
        return
      case 'wallet':
        router.push({ path: UserWalletPageEnum.path })
        return
      case 'back':
        router.back()
        return
    }
  }
  onMounted(() => {
    appStore.commitChangeIsViewAnnouncement(false)
    window.addEventListener('message', getIframeMessage)
  })
</script>

<template>
  <div>
    <iframe
      seamless
      :src="src"
      ref="iframe1"
      width="100%"
      :allowfullscreen="true"
      frameborder="0"
    ></iframe>
  </div>
</template>

<style lang="less" scoped>
  iframe {
    min-height: 100vh;
  }
</style>
