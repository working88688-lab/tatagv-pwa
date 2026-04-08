<!--
 * @Author: lichunfeng
 * @Date: 2021-10-16 15:54:43
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-17 20:18:42
 * @Description: 
-->
<template>
  <div class="adsDynamic" @click.stop="jump">
    <div
      v-for="(item, i) in img"
      :key="i"
      class="item"
      :class="{
        img4: img.length > 1 && img.length <= 4,
        img9: img.length > 4,
      }"
      :style="{
        marginBottom: size10,
        width: img.length > 1 && img.length <= 4 ? size170 : img.length > 4 ? size110 : '100%',
        height: img.length > 1 && img.length <= 4 ? size170 : img.length > 4 ? size110 : 'unset',
      }"
    >
      <lazy-component style="width: 100%; height: 100%">
        <Image :src="item" class="img" />
      </lazy-component>
    </div>
    <img class="empty" :style="{ opacity: 0, width: size110 }" />
  </div>
</template>

<script lang="ts">
  export default {
    name: 'AdsDynamic',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import Image from '/@/components/Pic/index.vue'
  import AdImage from '/@/components/AdImage/index.vue'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import { appStore } from '/@/store/modules/app'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'

  const props = defineProps<{
    img: Array<any>
    // domain: string
    jumpType: number
    jumpUrl: string
  }>()

  const size10 = computed(() => useAdaptPx(10))
  const size150 = computed(() => useAdaptPx(150))
  const size110 = computed(() => useAdaptPx(110))
  const size170 = computed(() => useAdaptPx(170))

  const domain = computed(() => appStore.getUserInfoState.imgDomain)

  const jump = () => {
    if (props.jumpType === 1) {
      useAdJump(props.jumpUrl)
    } else {
      window.open(props.jumpUrl, '_blank')
    }
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  .adsDynamic {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .item {
      width: 100%;
      // margin-bottom: 2vw;
      .img {
        width: 100%;
        display: inline-block;
      }
    }
    // .img4 {
    //   width: 45vw;
    //   height: 45vw;
    // }
    // .img9 {
    //   width: 30vw;
    //   height: 30vw;
    // }
  }
</style>
