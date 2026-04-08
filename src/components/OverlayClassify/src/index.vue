<!--
 * @Author: zi_qi
 * @Date: 2022-06-20 17:30:27
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-10-13 20:14:29
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'OverlayClassify',
  }
</script>
<script setup lang="ts">
  import { Popup } from 'vant'
  import { computed, watch } from 'vue'
  import { useRouter } from 'vue-router'

  import { useFetchVideoTagsByClassify } from '/@/apiFetchHooks/video/tag'
  import { ClassifyInfoEnum } from '/@/enums/homePageEnum'
  import { VideoBaseTagType } from '/@/models/video/baseTag'
  const props = defineProps<{
    show: boolean
    classifyId: number
  }>()
  const emits = defineEmits<{
    (event: 'close'): void
  }>()
  const router = useRouter()
  const show = computed(() => props.show)
  const { data, run } = useFetchVideoTagsByClassify()

  function handleSelect(t: VideoBaseTagType) {
    router.push({
      path: `${ClassifyInfoEnum.jump}`,
      query: {
        t: t.tagsTitle,
      },
    })
    emits('close')
  }
  function handleClose() {
    emits('close')
  }
  watch(
    () => props.classifyId,
    (v) => {
      if (v) {
        run({ classifyId: v })
      }
    },
    {
      immediate: true,
    }
  )
</script>
<template>
  <Popup v-model:show="show" :z-index="9999">
    <div class="box">
      <div class="list">
        <div class="item" v-for="t in data?.data" @click="handleSelect(t)">
          {{ t.tagsTitle }}
        </div>
      </div>
      <div class="close" @click="handleClose">
        <img src="/@/assets/home/ic_close.png" alt="" />
      </div>
    </div>
  </Popup>
</template>
<style lang="less">
  :root {
    --van-popup-background-color: rgba(20, 20, 20, 0);
  }
</style>
<style lang="less" scoped>
  .box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 400px;
    background: rgba(20, 20, 20, 0);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    font-size: 0;
    .list {
      width: 100%;
      height: 60vh;
      overflow: auto;
      .item {
        font-family: PingFangSC-Regular;
        font-size: 20px;
        color: #989898;
        padding-bottom: 40px;
      }
    }
    .close {
      width: 100%;
      height: 100px;
      margin-bottom: 55px;
      margin-top: 20px;
      img {
        width: 53px;
        height: 53px;
      }
    }
  }
</style>
