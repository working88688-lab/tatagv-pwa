<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 19:05:50
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-28 09:28:08
 * @Description: 
-->
<script lang="ts">
  export default {
    name: CollectInfoPageEnum.name,
  }
</script>
<script setup lang="ts">
  import { CollectInfoPageEnum } from '/@/enums/homePageEnum'
  import Page from '/@/layouts/page'
  import { Sticky, Icon } from 'vant'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { useFetchCollectColl, useFetchUserCollect } from '/@/apiFetchHooks/home'
  import { computed, onMounted, ref, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useFetchUserVideos } from '/@/apiFetchHooks/user'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { Image } from '/@/components/Image'
  import useNumberFormat from '/@/hooks/web/useNumberFormat'
  import { timeDate } from '/@/utils/time'
  import { PlayPageEnum } from '/@/enums/pageEnum'
  import { appStore } from '/@/store/modules/app'
  const route = useRoute()
  const router = useRouter()
  const collectionName = computed(() => route.params.t.toString())

  const userId = computed(() => (route.query.u ? Number(route.query.u) : undefined))

  const { data, run } = useFetchUserCollect({
    userId: userId.value,
    collectionName: collectionName.value,
  })
  const { run: collect } = useFetchCollectColl()
  const { ...config } = useFetchUserVideos({
    userId: userId.value,
    collectionName: collectionName.value,
    pageSize: 10,
  })
  const info = computed(() => {
    if (data.value && data.value.length) return data.value[0]
  })
  const isCollect = ref(info.value?.isCollect)
  const collectNum = ref(info.value?.collect || 0)
  function handleBack() {
    router.back()
  }
  function handlePlay(videoId: number) {
    router.push({
      path: `${PlayPageEnum.jump}${videoId}`,
    })
  }
  async function handleColl() {
    if (!info.value?.collectionId) return
    if (isCollect.value) {
      await collect({ collectionId: info.value?.collectionId, likeFlag: false })
      isCollect.value = false
      collectNum.value -= 1
    } else {
      await collect({ collectionId: info.value?.collectionId, likeFlag: true })
      isCollect.value = true
      collectNum.value += 1
    }
  }
  onMounted(() => {
    run()
  })
  watch(
    () => userId.value,
    (v) => {
      if (v) {
        config.run()
      }
    }
  )
</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="back">
        <Icon name="arrow-left" size="24" @click="handleBack" color="#fff" />
      </div>
    </Sticky>
    <div class="info">
      <div class="cover">
        <NoCacheImg :src="info?.collectionCoverImg" />
      </div>
      <div class="name">
        <div class="t">{{ info?.collectionName }}</div>
        <div class="num">
          <span>{{ collectNum }}人收藏</span>
          <img src="/@/assets/play/ic_coll.png" alt="" />
          <span>共{{ info?.videoNum }}个视频</span>
        </div>
      </div>
    </div>
    <div class="btn" @click="handleColl" v-if="userId != appStore.getUserInfoState.userId">
      <img src="/@/assets/play/like_y.png" v-if="isCollect" alt="" />
      <img src="/@/assets/play/like_n.png" v-else alt="" />
      <span>{{ isCollect ? '已收藏' : '收藏合集' }}</span>
    </div>
    <PullRefreshList :config="config">
      <div class="list">
        <div
          class="video"
          @click="handlePlay(video.videoId)"
          v-for="video in config.dataList.value"
        >
          <div class="cover">
            <Image :src="video.coverImg[0]" />
          </div>
          <div class="infot">
            <div class="name">{{ video.title }}</div>
            <div class="times"
              >{{ useNumberFormat(video.fakeWatchNum) }}次播放<span
                >{{ timeDate(video.createdAt) }}发布</span
              >
            </div>
          </div>
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 0 auto;

    .video {
      display: flex;
      align-items: center;
      height: 104px;
      margin-bottom: 15px;

      .cover {
        width: 182px;
        height: 104px;
        border-radius: 4px;
        overflow: hidden;

        & > div {
          width: 100%;
          height: 100%;
        }
      }

      .infot {
        width: 180px;
        margin-left: 10px;
        text-align: left;

        .name {
          width: 180px;
          font-family: PingFangSC-Regular;
          font-size: 13px;
          color: #ffffff;
          letter-spacing: 0;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          overflow: hidden;
          /*! autoprefixer: off */
          -webkit-box-orient: vertical;
        }

        .times {
          font-family: PingFangSC-Regular;
          font-size: 9px;
          color: #a4a4b2;
          letter-spacing: 0.32px;
          margin-top: 35px;
        }
      }
    }
  }

  .info {
    width: 372px;
    margin: 20px auto 0;
    display: flex;
    align-items: center;

    .cover {
      width: 154px;
      height: 87px;
      overflow: hidden;
      border-radius: 4px;

      & > div {
        width: 100%;
        height: 1005;
      }
    }

    .name {
      text-align: left;
      margin-left: 12px;
      flex: 1;
      overflow: hidden;

      .t {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
      }

      .num {
        font-family: PingFangSC-Regular;
        font-size: 11px;
        color: #a4a4b2;
        letter-spacing: 0;
        margin-top: 10px;
        display: flex;
        align-items: center;

        img {
          width: 12px;
          margin: 0 4px 0 12px;
        }
      }
    }
  }

  .btn {
    width: 372px;
    height: 40px;
    background: #292a31;
    border-radius: 4px;
    margin: 19px auto;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 24px;
      margin-right: 5px;
    }
  }

  .back {
    height: 50px;
    width: 400px;
    text-align: left;
    line-height: 50px;
    background: #14151d;

    .van-icon {
      margin-left: 14px;
    }
  }
</style>
