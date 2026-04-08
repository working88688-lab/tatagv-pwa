<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 14:27:54
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 17:52:07
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'InfoTab',
  }
</script>
<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useFetchCancelFavoritesVideo, useFetchFavoritesVideo } from '/@/apiFetchHooks/video/like'
  import { ShareAndSpreadPageEnum } from '/@/enums/pageEnum'
  import { VideoType } from '/@/models/video'
  const props = defineProps<{
    info: VideoType
  }>()
  const emits = defineEmits<{
    (event: 'changeTab', a: number): void
  }>()

  const router = useRouter()
  const active = ref(1)
  const isFavorite = ref(props.info.isFavorite)
  const favorites = ref(props.info.fakeFavorites)
  const { run: sure } = useFetchFavoritesVideo()
  const { run: cancle } = useFetchCancelFavoritesVideo()
  function handleShare() {
    router.push({
      path: ShareAndSpreadPageEnum.path,
    })
  }
  async function handleFavorite() {
    if (isFavorite.value) {
      await cancle({ videoIds: [props.info.videoId] })
      favorites.value -= 1
      isFavorite.value = false
    } else {
      await sure({ videoId: props.info.videoId })
      favorites.value += 1
      isFavorite.value = true
    }
  }
  function handleChange(t: number) {
    if (t === active.value) return
    active.value = t
    emits('changeTab', t)
  }
  // function handleComm() {
  //   console.log('发评论')
  // }
</script>
<template>
  <div class="ttt">
    <div class="jj" @click="handleChange(1)" :class="{ active: active === 1 }">简介</div>
    <div class="jj pl" @click="handleChange(2)" :class="{ active: active === 2 }"
      >评论 {{ info.commentNum }}</div
    >
    <div class="sc" @click="handleFavorite">
      <img v-if="isFavorite" src="/@/assets/play/like_y.png" alt="" />
      <img v-else src="/@/assets/play/like_n.png" alt="" />
      <span>{{ favorites }}</span>
    </div>
    <div class="fx" @click="handleShare">
      <img src="/@/assets/play/share.png" alt="" />
      <span>分享无限看</span>
    </div>
    <!-- <div class="comm" v-if="active === 2" @click="handleComm">
      <span>戳我发评论</span>
      <img src="/@/assets/play/ic_comm.png" alt="" />
    </div> -->
  </div>
</template>
<style lang="less" scoped>
  .ttt {
    width: 400px;
    height: 48px;
    background: #2c263f;
    display: flex;
    align-items: center;
    .jj {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #a4a4b2;
      letter-spacing: 0;
      width: 50px;
      text-align: center;
      margin: 5px;
    }
    .sc {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      letter-spacing: 0;
      text-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
      margin-left: 80px;
      display: flex;
      align-items: center;
      img {
        width: 21px;
        margin-right: 7px;
      }
    }
    .fx {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      letter-spacing: 0;
      text-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
      margin-left: 33px;
      display: flex;
      align-items: center;
      img {
        width: 25px;
        margin-right: 7px;
      }
    }
    .active {
      font-family: PingFangSC-Medium;
      font-size: 16px;
      color: #ffffff;
      letter-spacing: 0;
      height: 48px;
      line-height: 48px;
      position: relative;
      &::after {
        content: '';
        width: 20px;
        height: 4px;
        position: absolute;
        background: #ffffff;
        border-radius: 2px;
        left: 15px;
        bottom: 5px;
      }
    }
    .pl {
      margin-left: 10px;
    }
    .comm {
      margin-left: 150px;
      width: 100px;
      height: 24px;
      background: #363362;
      border: 0 solid #ffffff;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #afaec0;
      letter-spacing: 0;
      img {
        width: 15px;
        margin-left: 5px;
      }
    }
  }
</style>
