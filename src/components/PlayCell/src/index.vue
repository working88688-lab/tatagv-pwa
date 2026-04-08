<!--
 * @Author: zi_qi
 * @Date: 2023-03-01 15:18:54
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-03 15:26:11
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PlayCell',
  }
</script>
<script setup lang="ts">
  import { VideoType } from '/@/models/video'
  import { NoCacheImg1 } from '../../NoCacheImg1'
  import { Avatar } from '/@/components/Avatar'
  import { computed, onMounted, ref } from 'vue'
  import { useFetchBloogerAtten, useFetchBloogerUnAtten } from '/@/apiFetchHooks/home'
  import { useRect } from '@vant/use'
  import Player from '/@/views/home/components/Player.vue'
  import { homePageStore } from '/@/store/modules/home'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import { PlayPageEnum, SearchResultPageEnum, StudioInfoPageEnum } from '/@/enums/pageEnum'
  import { CollectInfoPageEnum } from '/@/enums/homePageEnum'
  import { searchStore } from '/@/store/modules/search'
  const props = defineProps<{
    video: VideoType
    classifyId: number
  }>()
  const router = useRouter()
  const { run: atten } = useFetchBloogerAtten()
  const { run: unatten } = useFetchBloogerUnAtten()
  const attention = ref(props.video.attention)
  const root = ref()
  const canView = ref(false)
  const muted = ref(false)
  const coverImageSrc = computed(() =>
    props.video.coverImg && props.video.coverImg.length ? props.video.coverImg[0] : ''
  )
  const tags = computed(() => {
    if (props.video.tagTitles && props.video.tagTitles.length) {
      return props.video.tagTitles.slice(0, 3)
    }
    return []
  })
  function handleBlogger() {
    router.push({
      path: `${StudioInfoPageEnum.jump}${props.video.userId}`,
    })
  }
  function handleTag(v: string) {
    searchStore.updateSearchHistoryList(v)
    const t = encodeURIComponent(v)

    router.push({
      path: `${SearchResultPageEnum.jump}${t}`,
    })
  }
  async function handleAtten() {
    if (attention.value) {
      await unatten({ toUserId: props.video.userId })
      attention.value = false
    } else {
      await atten({ toUserId: props.video.userId })
      attention.value = true
    }
    appStore.commitAttentionRefresh(props.video.userId)
  }
  const timer = ref()
  function scrollToTop() {
    const rect = useRect(root)
    timer.value = null
    if (!props.video.previewUrl) return
    timer.value = setTimeout(() => {
      if (rect.y > 170 && rect.y < 460 && props.video.videoUrl) {
        canView.value = true
        muted.value = true
      } else {
        canView.value = false
        muted.value = false
      }
    }, 1000)
  }
  function handleMuted() {
    if (canView.value) {
      muted.value = !muted.value
    }
  }
  function handleClick() {
    router.push({
      path: `${PlayPageEnum.jump}${props.video.videoId}`,
    })
  }
  function handleInfo() {
    router.push({
      path: `${CollectInfoPageEnum.jump}${props.video.collectionName}`,
      query: { u: props.video.userId },
    })
  }

  onMounted(() => {
    scrollToTop()
    window.addEventListener('scroll', scrollToTop)
  })
</script>
<template>
  <div class="video1" ref="root">
    <div class="cover">
      <Player
        v-if="canView && video.videoUrl && homePageStore.getclassifyId === props.classifyId"
        :video-url="video.videoUrl"
        :play-path="video.playPath"
        :muted="muted"
      />
      <NoCacheImg1 :src="coverImageSrc" v-else width="480" />
      <div class="icon" @click="handleMuted">
        <img v-if="!muted" src="/@/assets/home/ic_nomuted.png" alt="" />
        <img v-else src="/@/assets/home/ic_muted.png" alt="" />
      </div>
      <div class="mask" @click="handleClick"></div>
    </div>
    <div class="title">{{ video.title }}</div>
    <div class="blogger">
      <div class="logo" @click="handleBlogger">
        <Avatar :src="video.logo" />
        <div class="blo" v-if="video.blogger">
          <img src="/@/assets/home/ic_up.png" alt="" />
        </div>
      </div>
      <div class="ccc">
        <div class="name" @click="handleBlogger">{{ video.nickName }}</div>
        <div class="tags">
          <div class="tag" @click="handleTag(tag)" v-for="tag in tags">{{ tag }}</div>
          <div class="tag hj" @click="handleInfo" v-if="video.collectionName">看此合集></div>
        </div>
      </div>
      <div class="atten" @click="handleAtten" :class="{ atteny: attention }">{{
        attention ? '已关注' : '+关注'
      }}</div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .video1 {
    width: 372px;
    margin: 0 auto 15px;
    background: #2c263f;
    border-radius: 4px;
    overflow: hidden;
    .cover {
      width: 372px;
      height: 206px;
      position: relative;
      & > div {
        width: 100%;
        height: 100%;
      }
      .icon {
        position: absolute;
        right: 10px;
        bottom: 10px;
        width: max-content;
        height: max-content;
        z-index: 55;
        img {
          width: 20px;
          height: 20px;
        }
      }
      .mask {
        position: absolute;
        left: 0;
        top: 0;
      }
    }
    .title {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #b3b2b7;
      letter-spacing: 0;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
      text-align: left;
      margin: 8px 4px;
    }
    .blogger {
      display: flex;
      align-items: center;
      border-top: 1px solid #453969;
      height: 60px;
      width: 364px;
      margin: 0 auto;
      .logo {
        width: 40px;
        height: 40px;
        margin-left: 4px;
        position: relative;
        .blo {
          width: 13px;
          height: 13px;
          position: absolute;
          right: 0;
          bottom: 0;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      .ccc {
        flex: 1;
        margin-left: 6px;
        text-align: left;
        .name {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #ffffff;
          letter-spacing: 0;
        }
        .tags {
          display: flex;
          margin-top: 4px;
          .tag {
            background: #423765;
            border-radius: 1px;
            font-family: PingFangSC-Regular;
            font-size: 11px;
            color: #bdbdbd;
            letter-spacing: 0;
            margin-right: 4px;
            padding: 0 4px;
          }
          .hj {
            font-family: PingFangSC-Regular;
            font-size: 11px;
            color: #b940ff;
            letter-spacing: 0;
          }
        }
      }
      .atten {
        margin-right: 10px;
        width: 64px;
        height: 30px;
        background: #423765;
        border-radius: 15px;
        line-height: 30px;
        color: #b940ff;
        font-size: 12px;
      }
      .atteny {
        color: rgba(255, 255, 255, 0.5);
        font-size: 12px;
      }
    }
  }
</style>
