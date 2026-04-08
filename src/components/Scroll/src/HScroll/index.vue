<!--
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/components/Scroll/src/HScroll/index.vue
 * @Date: 2021-09-23 18:08:58
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-10-11 19:38:26
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'HScroll',
  }
</script>

<script lang="ts" setup>
  import { ref, nextTick, onBeforeUnmount, onMounted } from 'vue'
  import BScroll from 'better-scroll'

  const scroll = ref()

  const HScrollRef = ref(null)

  const randomStr = `${Math.random()}`.slice(2)

  const className = ref(`hscrollref${randomStr}`)

  const registerScroll = () => {
    nextTick(() => {
      if (!HScrollRef.value) return
      setTimeout(() => {
        scroll.value = BScroll(`.${className.value}`, {
          scrollX: true,
          click: true,
          eventPassthrough: 'vertical',
          observeDOM: true,
        })
      }, 100)
    })
  }

  onMounted(() => {
    registerScroll()
  })

  onBeforeUnmount(() => scroll.value?.destroy())
</script>

<template>
  <div ref="HScrollRef" :class="className">
    <slot />
  </div>
</template>
<style scoped lang="less">
  div {
    position: relative;
    overflow: hidden;
    white-space: nowrap;
  }
</style>
