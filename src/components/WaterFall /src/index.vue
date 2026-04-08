<!--
 * @Author: zi_qi
 * @Date: 2022-10-22 15:03:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-04 16:21:45
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'WaterFall',
  }
</script>
<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { Waterfall } from 'vue-waterfall-plugin-next'
  import 'vue-waterfall-plugin-next/style.css'
  import { ProtrayBaseType } from '/@/models/portray'
  import { Image } from '/@/components/Image'
  import { PortrayDetailPageEnum } from '/@/enums/pageEnum'
  const props = defineProps<{
    photoList: ProtrayBaseType[]
  }>()

  const router = useRouter()

  function handleJump(portrayPicId: number) {
    router.push({
      path: `${PortrayDetailPageEnum.jump}${portrayPicId}`,
    })
  }
</script>
<template>
  <Waterfall
    :list="props.photoList"
    :breakpoints="{
      500: {
        rowPerView: 2,
      },
    }"
  >
    <template #item="{ item, url, index }">
      <div class="card" :key="item.videoId" @click="handleJump(item.portrayPicId)">
        <Image :src="item.coverImg" />
        <div class="num">{{ item.imgNum }}</div>
      </div>
    </template>
  </Waterfall>
</template>
<style lang="less" scoped>
  .waterfall-list {
    .card {
      width: 100%;
      margin-bottom: 6px;
      border-radius: 6px;
      overflow: hidden;

      & > div {
        width: 100%;
        height: 100%;
      }
      .num {
        width: max-content;
        height: max-content;
        position: absolute;
        right: 9px;
        top: 9px;
        background: rgba(0, 0, 0, 0.3);
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #ffffff;
        letter-spacing: 0;
        padding: 0 5px;
        border-radius: 10px;
      }
    }
  }
</style>
<style lang="less">
  .waterfall-list {
    background-color: #000 !important;
  }
</style>
