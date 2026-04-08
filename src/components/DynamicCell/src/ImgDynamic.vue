<!--
 * @Author: lichunfeng
 * @Date: 2021-10-16 15:54:43
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-27 17:04:04
 * @Description: 
-->
<template>
  <div
    class="imgDynamic"
    :class="{
      grid2: data.length > 1 && data.length <= 4,
      grid3: data.length > 4,
    }"
  >
    <div class="item" v-for="(img, i) in data" :key="i" @click.stop="preview(i)">
      <lazy-component style="width: 100%; height: 100%">
        <Image :src="img" class="img" />
      </lazy-component>
    </div>
  </div>
  <Popup
    v-model:show="previewShow"
    teleport="body"
    :style="{ width: '100%', height: '100%', background: 'rgba(0,0,0,.5)' }"
  >
    <PreviewSwiper v-if="previewShow" :data="data" :index="curIndex" @close="previewShow = false" />
  </Popup>
</template>

<script lang="ts">
  export default {
    name: 'ImgDynamic',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ImagePreview, Toast, Popup } from 'vant'
  // import { Image } from '/@/components/Image'
  import Image from '/@/components/Pic/index.vue'
  import PreviewSwiper from './PreviewSwiper.vue'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import { VipCenterPageEnum } from '/@/enums/pageEnum'

  const props = defineProps<{
    data: Array<any>
    dynamicId: number
  }>()

  const userInfo = computed(() => appStore.getUserInfoState)
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const router = useRouter()
  const domain = computed(() => userInfo.value.imgDomain)
  const previewShow = ref(false)
  const curIndex = ref(0)

  const preview = (index: number) => {
    if (!vipStatus.value) {
      appStore.commitPermissionTip({ show: true, text: '权限不足', msg: '开通会员后查看' })
      return
    }
    curIndex.value = index
    previewShow.value = true
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  img {
    display: inline-block;
  }
  .imgDynamic {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr;
    place-items: center;
    grid-gap: 8px;
    .item {
      width: 100%;
      max-height: 174px;
      border-radius: 8px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
      .img {
        width: 100%;
        height: 100%;
        display: inline-block;
      }
    }
  }
  .grid2 {
    grid-template-columns: 1fr 1fr;
    .item {
      width: 170px;
      height: 170px;
    }
  }
  .grid3 {
    grid-template-columns: 1fr 1fr 1fr;
    .item {
      width: 112px;
      height: 112px;
    }
  }

  .previewBox {
    width: 100%;
    height: 100%;
    .close {
      width: 20px;
      img {
        width: 100%;
      }
    }
  }
</style>
