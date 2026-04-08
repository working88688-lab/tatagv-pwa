<script lang="ts">
  export default {
    name: 'StartPopUpAds',
  }
</script>

<script lang="ts" setup>
  import { Icon } from 'vant'
  import { computed, ref } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'

  const emits = defineEmits(['close'])

  const ads = computed(() => adStore.getAdsManagers[AdPlaceEnum.START_POP_UP].weightSortedAds)

  // 常量定义
  const ADS_PER_PAGE = 3

  // 当前页码
  const currentPage = ref(0)

  // 计算当前页的广告
  const currentPageAds = computed(() => {
    const start = currentPage.value * ADS_PER_PAGE
    const end = start + ADS_PER_PAGE
    return ads.value.slice(start, end)
  })

  // 计算是否还有下一页
  const hasNextPage = computed(() => {
    return (currentPage.value + 1) * ADS_PER_PAGE < ads.value.length
  })

  // 渲染下一页广告
  function showNextPage() {
    if (hasNextPage.value) {
      currentPage.value += 1
    } else {
      // 已经是最后一页，关闭弹窗
      emits('close')
    }
  }

  // 重置到第一页
  function resetToFirstPage() {
    currentPage.value = 0
  }
</script>

<template>
  <main class="as" @click.stop v-if="currentPageAds.length">
    <div class="close">
      <Icon name="close" @click.stop="showNextPage" />
    </div>
    <div class="adcover" v-for="ad in currentPageAds" :key="ad.id">
      <AdImage :ad="ad" :length="currentPageAds.length" />
    </div>
  </main>
</template>

<style lang="less" scoped>
  .as {
    position: relative;
    height: 100%;
    box-sizing: border-box;
    padding: 10vh 5vw 10vh;
    display: grid;
    grid-template: auto auto auto auto / 1fr;
  }
  .adcover {
    overflow: hidden;
    // margin-bottom: 10px;
    height: 200px;
  }
  .close {
    width: 100%;
    color: var(--van-white);
    right: 0;
    text-align: right;
    i {
      font-size: 39px;
      font-weight: 400;
    }
  }
</style>
