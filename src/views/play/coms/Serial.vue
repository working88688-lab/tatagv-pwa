<!--
 * @Author: zi_qi
 * @Date: 2022-06-30 10:12:54
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 19:51:17
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Serial',
  }
</script>
<script setup lang="ts">
  import { onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useFetchUserVideos } from '/@/apiFetchHooks/user'
  import { HScroll } from '/@/components/Scroll'
  import { PlayPageEnum } from '/@/enums/pageEnum'
  import { VideoType } from '/@/models/video'
  import { Image } from '/@/components/Image'
  import { CollectInfoPageEnum } from '/@/enums/homePageEnum'
  const router = useRouter()
  const props = defineProps<{
    info: VideoType
  }>()
  const { ...config } = useFetchUserVideos({
    userId: props.info.userId,
    collectionName: props.info.collectionName,
    pageSize: 6,
  })
  function handlePlay(videoId: number) {
    router.push({
      path: `${PlayPageEnum.jump}${videoId}`,
    })
  }
  function handleInfo() {
    router.push({
      path: `${CollectInfoPageEnum.jump}${props.info.collectionName}`,
      query: { u: props.info.userId },
    })
  }
  onMounted(() => {
    if (props.info.collectionName) {
      config.run()
    }
  })
</script>
<template>
  <div class="serial" v-if="info.collectionName">
    <div class="title">
      <div class="icon"></div>
      <div class="t">{{ info.collectionName }}</div>
      <div class="n" @click="handleInfo"
        >{{ info.collectionVideoNum }}个视频 <img src="/@/assets/home/ic_more.png" alt=""
      /></div>
    </div>
    <HScroll>
      <div class="list">
        <div
          class="video"
          @click="handlePlay(video.videoId)"
          v-for="video in config.dataList.value"
        >
          <div class="cover">
            <Image :src="video.coverImg[0]" />
          </div>
          <div class="title">{{ video.title }}</div>
        </div>
      </div>
    </HScroll>
  </div>
</template>
<style lang="less" scoped>
  .serial {
    margin: 20px auto 0;
    .title {
      display: flex;
      align-items: center;
      .icon {
        width: 4px;
        height: 17px;
        background: #b940ff;
      }
      .t {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
        margin-left: 6px;
        flex: 1;
      }
      .n {
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #808080;
        letter-spacing: 0.6px;
        display: flex;
        align-items: center;
        img {
          width: 13px;
          margin-left: 5px;
        }
      }
    }
    .list {
      display: inline-flex;
      margin-top: 12px;
      .video {
        margin-right: 8px;
        .cover {
          width: 280px;
          height: 160px;
          border-radius: 6px;
          overflow: hidden;
          & > div {
            width: 100%;
            height: 100%;
          }
        }
        .title {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #ffffff;
          letter-spacing: 0.44px;
          margin-top: 8px;
        }
      }
    }
  }
</style>
