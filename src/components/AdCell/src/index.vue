<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/AdCell/src/Cell/index.vue
 * @Date: 2021-10-14 22:47:57
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-12-29 15:09:45
 * @Description: 
-->

<script lang="ts">
  export default {
    name: 'AdCell',
  }
</script>

<script lang="ts" setup>
  import { AdImage } from '/@/components/AdImage'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import type { AdvertisementInfo } from '/@/models/ads'

  const emits = defineEmits<{
    (event: 'loadFinish'): void
  }>()

  const props = withDefaults(
    defineProps<{
      ad: AdvertisementInfo
      action?: boolean
      bot?: boolean
    }>(),
    {
      action: false,
      bot: false,
    }
  )
  const click = () => {
    useAdJump(props.ad)
  }
</script>

<template>
  <div @click="click" class="adi">
    <div class="`cover">
      <AdImage :ad="ad" @loadFinish="emits('loadFinish')" />
    </div>
    <div class="tag" v-if="action">广告</div>
    <div class="tag1" v-if="bot">广告</div>
  </div>
</template>

<style lang="less" scoped>
  .adi {
    height: 100%;
    width: 100%;
    position: relative;
    overflow: hidden;
    .cover {
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 100%;
      & > div {
        height: 100%;
      }
    }

    .tag {
      position: absolute;
      right: 4px;
      top: 4px;
      display: inline-block;
      font-size: 8px;
      font-weight: 500;
      color: #ffffff;
      background: rgba(0, 0, 0, 0.8);
      padding: 1px 7.5px;
      border-radius: 5px;
    }

    .tag1 {
      position: absolute;
      right: 4px;
      bottom: 4px;
      display: inline-block;
      font-size: 8px;
      font-weight: 500;
      color: #000;
      background: #fff;
      padding: 1px 7.5px;
      border-radius: 5px;
    }
  }
</style>
