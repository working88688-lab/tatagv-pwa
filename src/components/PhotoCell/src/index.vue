<!--
 * @Author: zi_qi
 * @Date: 2022-10-17 20:36:26
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-09-21 11:42:12
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PhotoCell',
  }
</script>
<script setup lang="ts">
  import { Image } from '/@/components/Image'
  import { PhotoType } from '/@/models/video'
  import { Popup, Swipe, SwipeItem, Icon } from 'vant'
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { AnnouncerPageEnum } from '/@/enums/pageEnum'
  const props = withDefaults(
    defineProps<{
      src: string
      idx: number
      list: PhotoType[]
      btn?: boolean
    }>(),
    {
      btn: false,
    }
  )
  const show = ref(false)
  const nowIdx = ref(props.idx)
  const router = useRouter()
  function handleChange(v: number) {
    nowIdx.value = v
  }
  function handlego(userId: number) {
    router.push({
      path: `${AnnouncerPageEnum.jump}${userId}`,
    })
  }
</script>
<template>
  <div class="cell" @click="show = true">
    <Image :src="props.src" />
  </div>
  <Popup v-model:show="show" teleport="body" @click="show = false">
    <div class="now">{{ nowIdx + 1 }}/{{ props.list.length }}</div>
    <div class="ps">
      <Swipe
        :initial-swipe="props.idx"
        @change="handleChange"
        :loop="false"
        :show-indicators="false"
        lazy-render
      >
        <SwipeItem v-for="p in props.list">
          <div class="p">
            <Image :src="p.imgUrl" />
            <div class="go" v-if="btn" @click="handlego(p.userId)">
              <img src="/@/assets/announcer/go_home.png" alt="" />
            </div>
          </div>
        </SwipeItem>
      </Swipe>
    </div>
  </Popup>
</template>
<style lang="less" scoped>
  .cell {
    width: 100%;
    height: 100%;
    border-radius: 5px;
    overflow: hidden;
    & > div {
      width: 100%;
      height: 100%;
    }
  }
  .now {
    color: #fff;
    text-align: center;
    position: fixed;
    top: 25px;
    left: 0;
    width: 100%;
    font-size: 20px;
  }
  .p {
    position: relative;
    .go {
      width: 80px;
      position: absolute;
      bottom: 0;
      right: 0;
      img {
        width: 100%;
      }
    }
  }
</style>
<style lang="less">
  .ps {
    width: 400px;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: rgba(0, 0, 0, 0.1);
    .p {
      width: 400px;
      height: auto;
      & > div {
        width: 100%;
      }
    }
    .van-swipe-item {
      display: flex;
      justify-content: center;
      flex-direction: column;
    }
  }
  .van-popup {
    background: none;
  }
</style>
