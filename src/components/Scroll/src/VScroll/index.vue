<!--
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/components/Scroll/VScroll/index.vue
 * @Date: 2021-09-23 18:12:25
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-10 17:05:46
 * @Description: 
-->
<script lang="ts">
  import { ref, onBeforeUnmount, onMounted, nextTick } from 'vue'
  export default {
    name: 'VScroll',
  }
</script>

<script lang="ts" setup>
  import BScroll from 'better-scroll'

  const scroll = ref()

  const VScrollRef = ref(null)

  const randomStr = `${Math.random()}`.slice(2)

  const className = ref(`vscrollref${randomStr}`)

  const registerScroll = () => {
    nextTick(() => {
      if (!VScrollRef.value) return
      setTimeout(() => {
        scroll.value = BScroll(`.${className.value}`, {
          scrollY: true,
          click: true,
          eventPassthrough: 'horizontal',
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
  <div ref="VScrollRef" :class="className">
    <slot />
  </div>
</template>
<style scoped lang="less">
  div {
    // position: relative;
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    overflow: hidden;
    white-space: nowrap;

    li {
      vertical-align: top;
    }
  }
</style>
