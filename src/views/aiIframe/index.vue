<script lang="ts">
  import { computed, onMounted, onUnmounted, ref } from 'vue'
  import { AiNewPageEnum } from './enums/pageEnum'
  import { ShareAndSpreadPageEnum, UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'

  export default {
    name: AiNewPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { useRouter } from 'vue-router'
  import { aiStore } from '/@/store/modules/ai'

  const props = withDefaults(
    defineProps<{
      isHome?: boolean
    }>(),
    {
      isHome: false,
    }
  )

  const router = useRouter()
  const src = computed(() => `${aiStore.getAiUrl}&isHome=${props.isHome}`)

  const iframeAi = ref()
  const loaded = ref(false)
  function getIframeMessage(e: any) {
    const data = e.data
    switch (data) {
      case 'vip':
        router.push({ path: VipCenterPageEnum.path })
        return
      case 'wallet':
        router.push({ path: UserWalletPageEnum.path })
        return
      case 'startShare':
        router.push({ path: ShareAndSpreadPageEnum.path })
        return
      case 'back':
        router.back()
        return
    }
  }

  function iframeLoaded() {
    loaded.value = true
  }
  onMounted(() => {
    window.addEventListener('message', getIframeMessage)
  })
  onUnmounted(() => {
    window.removeEventListener('message', getIframeMessage)
  })
</script>

<template>
  <div class="newAiPage">
    <iframe
      seamless
      :src="src"
      ref="iframeAi"
      width="100%"
      :allowfullscreen="true"
      frameborder="0"
      @load="iframeLoaded"
    ></iframe>
  </div>
</template>

<style lang="less" scoped>
  .newAiPage {
    position: relative;
    z-index: 0;
    // overflow-y: scroll;
    height: calc(100vh - env(safe-area-inset-bottom) - 30px);
  }

  iframe {
    height: 100%;
    // padding-bottom: calc(env(safe-area-inset-bottom) + 20px);
  }
</style>
