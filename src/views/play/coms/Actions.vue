<!--
 * @Author: zi_qi
 * @Date: 2023-02-20 16:04:26
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-20 16:39:28
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Actions',
  }
</script>
<script setup lang="ts">
  import { ref } from 'vue'
  import { useFetchCancelFavoritesVideo, useFetchFavoritesVideo } from '/@/apiFetchHooks/video/like'
  import { VideoDetailType } from '/@/models/video/play'
  import useNumberFormat from '/@/hooks/web/useNumberFormat'
  const props = defineProps<{
    info: VideoDetailType
  }>()
  const emits = defineEmits<{
    (event: 'showCommt'): void
    (event: 'showShare'): void
  }>()
  const { run: sureFavority } = useFetchFavoritesVideo()
  const { run: cancleFavority } = useFetchCancelFavoritesVideo()
  const data = ref(props.info)
  /** 点赞 */
  async function handleLike() {
    if (data.value.isFavorite) {
      await cancleFavority({ videoIds: [data.value.videoId] })
      data.value.isFavorite = false
      data.value.fakeFavorites -= 1
    } else {
      await sureFavority({ videoId: data.value?.videoId })
      data.value.isFavorite = true
      data.value.fakeFavorites += 1
    }
  }
  function handleComm() {
    emits('showCommt')
  }
  function handleShare() {
    emits('showShare')
  }
</script>
<template>
  <div class="actions">
    <div class="l">
      <div class="like" @click="handleLike">
        <img src="/@/assets/play/like_y.png" v-if="data.isFavorite" alt="" />
        <img src="/@/assets/play/like_n.png" v-else alt="" />
        <span>{{ useNumberFormat(data.fakeFavorites) }}</span>
      </div>
      <div class="like com" @click="handleComm">
        <img src="/@/assets/play/comm.png" alt="" />
        <span>{{ useNumberFormat(data.commentNum) }}</span>
      </div>
    </div>
    <div class="r" @click="handleShare">
      <img src="/@/assets/play/share.png" alt="" />
      <span>分享</span>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .actions {
    width: 355px;
    margin: 12px auto 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .l {
      width: 220px;
      height: 44px;
      background: #ffffff;
      box-shadow: 0 1px 1px 0 rgba(69, 69, 69, 0.05);
      border-radius: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      .like {
        display: flex;
        align-items: center;
        justify-content: center;
        img {
          width: 20px;
        }
        span {
          font-family: PingFangSC-Medium;
          font-size: 12px;
          color: #858585;
          margin-left: 3px;
        }
      }
      .com {
        margin-left: 30px;
      }
    }
    .r {
      width: 110px;
      height: 44px;
      background: #f5008d;
      border-radius: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      img {
        width: 21px;
      }
      span {
        font-family: PingFangSC-Medium;
        font-size: 12px;
        color: #ffffff;
        letter-spacing: 0;
        margin-left: 3px;
      }
    }
  }
</style>
