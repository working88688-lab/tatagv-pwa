<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:06:55
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-18 15:10:21
 * @Description: 
-->
<template>
  <div class="swiperBox">
    <Swipe
      ref="mySwiper"
      class="my-swipe"
      :initial-swipe="initIndex"
      :show-indicators="false"
      @change="change"
    >
      <SwipeItem v-for="(item, index) in data" :key="index">
        <lazy-component style="width: 100%; height: 100%; background: #0f1428">
          <Image :src="item" fit="contain" />
        </lazy-component>
      </SwipeItem>
    </Swipe>
    <div class="close">
      <Icon class="back" name="arrow-left" @click="close" />
      <span class="index">{{ curIndex + 1 }}/{{ data.length }}</span>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'PreviewSwiper',
  }
</script>

<script lang="ts" setup>
  import { ref, computed } from 'vue'
  import { Swipe, SwipeItem, Popup, Icon, Toast } from 'vant'
  import Image from '/@/components/Pic/index.vue'
  import { useComputedStyle, useAdaptPx } from '/@/hooks/web/useComputedStyle'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    data: Array<string>
    index?: number
  }>()

  const emits = defineEmits<{
    (event: 'close'): void
  }>()

  const mySwiper = ref<any>(null)
  const autoplay = ref<any>(3000)
  const posterShow = ref<any>(false)
  const initIndex = ref<any>(props.index || 0)
  const curIndex = ref<any>(initIndex.value)

  const change = (i: number) => {
    curIndex.value = i
  }

  const close = () => {
    emits('close')
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  .swiperBox {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;

    .my-swipe {
      width: 100%;
      height: 100%;
      background: #fff;
    }
    .close {
      position: absolute;
      top: 0;
      width: 100%;
      padding-right: 20px;
      height: 50px;
      background-image: linear-gradient(180deg, rgba(30, 30, 30, 0.9) 0%, rgba(0, 0, 0, 0) 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      .back {
        width: 20px;
        position: absolute;
        left: 15px;
      }
    }
  }
</style>
