<!--
 * @Author: zi_qi
 * @Date: 2022-06-21 10:56:05
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-08 10:47:14
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'OverlayRr',
  }
</script>
<script setup lang="ts">
  import { Overlay } from 'vant'
  import { computed } from 'vue'
  const props = defineProps<{
    show: boolean
    categoryType: number
  }>()
  const emits = defineEmits<{
    (event: 'handleCategoryType', t: { name: string; categoryType: number }): void
    (event: 'close'): void
  }>()
  const show = computed(() => props.show)
  const categoryType = computed(() => props.categoryType)
  const categorys = [
    { name: '电视剧', categoryType: 2 },
    { name: '电影', categoryType: 1 },
  ]
  function handleSelect(t: { name: string; categoryType: number }) {
    emits('handleCategoryType', t)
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
          :class="{ active: categoryType === t.categoryType }"
          v-for="t in categorys"
          @click="handleSelect(t)"
        >
          {{ t.name }}
        </div>
      </div>
      <div class="close" @click="handleClose">
        <img src="/@/assets/home/ic_close.png" alt="" />
      </div>
    </div>
  </Overlay>
</template>
<style lang="less" scoped>
  .box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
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
