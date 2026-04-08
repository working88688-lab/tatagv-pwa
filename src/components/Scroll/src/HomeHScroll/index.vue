<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/Scroll/src/HomeHScroll/index.vue
 * @Date: 2021-11-24 19:59:51
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-10-10 20:54:17
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'HomeHScroll',
  }
</script>

<script lang="ts" setup>
  import { ref, nextTick, onBeforeUnmount, onMounted, inject } from 'vue'
  import BScroll from 'better-scroll'

  const props = withDefaults(
    defineProps<{
      startX?: number
      startY?: number
    }>(),
    {
      startX: 0,
      startY: 0,
    }
  )

  const touchEventHandle = inject('HScrollTouchEventHandle') as (value: boolean) => void

  const start = () => touchEventHandle(false)
  const end = () => touchEventHandle(true)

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
          startX: props.startX,
          startY: props.startY,
        })
      }, 3000)
    })
  }

  onMounted(() => {
    registerScroll()
  })

  onBeforeUnmount(() => scroll.value?.destroy())
</script>

<template>
  <div ref="HScrollRef" class="aaa" :class="className" @touchstart="start" @touchend="end">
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
