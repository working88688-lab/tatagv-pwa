<!--
 * @Author: zi_qi
 * @Date: 2022-06-20 17:00:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-10-11 15:59:04
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'OverlayRem',
  }
</script>
<script setup lang="ts">
  import { Overlay } from 'vant'
  import { computed, onMounted } from 'vue'

  import { ClassifyType } from '/@/models/home'
  const props = defineProps<{
    show: boolean

    classify: ClassifyType[]
    classifyId: number
  }>()
  const emits = defineEmits<{
    (event: 'handleClassify', t: ClassifyType): void
    (event: 'close'): void
  }>()
  const show = computed(() => props.show)
  console.log(props.classify)
  function handleSelect(t: ClassifyType) {
    emits('handleClassify', t)
    emits('close')
  }
  function handleClose() {
    emits('close')
  }
</script>
<template>
  <Overlay :show="show" :z-index="999">
    <div class="box">
      <div class="list">
        <div
          class="item"
          :class="{ active: props.classifyId === t.classifyId }"
          v-for="t in props.classify"
          @click="handleSelect(t)"
        >
          {{ t.classifyTitle }}
        </div>
      </div>
      <div class="close" @click="handleClose">
        <img src="/@/assets/home/ic_close.png" alt="" />
      </div>
    </div>
  </Overlay>
</template>
<style lang="less">
  :root {
    --van-overlay-background-color: rgba(20, 20, 20, 0.7);
  }
</style>
<style lang="less" scoped>
  .box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: rgba(20, 20, 20, 0);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    font-size: 0;
    .list {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      .item {
        font-family: PingFangSC-Regular;
        font-size: 20px;
        color: #989898;
        margin-bottom: 40px;
      }
      .active {
        font-family: PingFangSC-Medium;
        font-size: 24px;
        color: #ffffff;
      }
    }
    .close {
      width: 100px;
      height: 100px;
      margin-bottom: 55px;
      img {
        width: 53px;
        height: 53px;
      }
    }
  }
</style>
