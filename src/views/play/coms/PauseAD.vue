<script lang="ts">
  export default {
    name: 'PauseAD',
  }
</script>
<script lang="ts" setup>
  import { Icon } from 'vant'
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'

  const emits = defineEmits<{
    (event: 'close'): void
  }>()
  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.LONG_VIDEO_PAUSE])
  const ad = computed(() => adsManager.value.getAdByWeightRandom())
</script>

<template>
  <div class="pause-ad" v-if="ad">
    <div class="cover">
      <AdImage :ad="ad" />

      <Icon name="close" size="30" color="#fff" class="close" @click.stop="emits('close')" />
    </div>
  </div>
</template>

<style lang="less" scoped>
  .pause-ad {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999;
    background-color: rgba(0, 0, 0, 0.8);
    .cover {
      position: relative;
      & > div {
        width: 220px;
        height: 135px;
        overflow: hidden;
        border-radius: 5px;
      }
      .close {
        width: 20px;
        position: absolute;
        top: -25px;
        right: -15px;
      }
    }
  }
</style>
