<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 16:03:32
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-01 16:57:31
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Introduction',
  }
</script>
<script setup lang="ts">
  import { Avatar } from '/@/components/Avatar'
  import { VideoType } from '/@/models/video'
  import useNumberFormat from '/@/hooks/web/useNumberFormat'
  import { timeDate } from '/@/utils/time'
  import { ref } from 'vue'
  import { appStore } from '/@/store/modules/app'
  import Tags from './Tags.vue'
  import Ad from './Ad.vue'
  import GuessLike from './GuessLike.vue'
  import Serial from './Serial.vue'
  import { useFetchBloogerAtten, useFetchBloogerUnAtten } from '/@/apiFetchHooks/home'
  import { useRouter } from 'vue-router'
  import { StudioInfoPageEnum } from '/@/enums/pageEnum'
  const { run: atten } = useFetchBloogerAtten()
  const { run: unatten } = useFetchBloogerUnAtten()
  const props = defineProps<{
    info: VideoType
  }>()
  const emits = defineEmits<{
    (event: 'checkRecVideo', videoId: number): void
  }>()
  function checkRecVideo(v: number) {
    emits('checkRecVideo', v)
  }
  const router = useRouter()
  const attention = ref(props.info.attention)
  async function handleAtten() {
    if (attention.value) {
      await unatten({ toUserId: props.info.userId })
      attention.value = false
    } else {
      await atten({ toUserId: props.info.userId })
      attention.value = true
    }
    appStore.commitAttentionRefresh(props.info.userId)
  }
  function handleBlogger() {
    router.push({
      path: `${StudioInfoPageEnum.jump}${props.info.userId}`,
    })
  }
</script>
<template>
  <div class="introduction">
    <div class="info">
      <div class="logo" @click="handleBlogger">
        <Avatar :src="info.logo" />
      </div>
      <div class="desc">
        <div class="name" @click="handleBlogger">{{ info.nickName }}</div>
        <div class="times"
          >{{ useNumberFormat(info.fakeWatchNum) }}次播放<span
            >{{ timeDate(info.createdAt) }}发布</span
          >
        </div>
      </div>
      <div class="atten" @click="handleAtten" :class="{ attention: attention }">{{
        attention ? '已关注' : `关注`
      }}</div>
    </div>
    <div class="title">{{ info.title }}</div>
    <Tags :tags="info.tagTitles" :info="info" />
    <Ad />
    <Serial :info="info" />
    <GuessLike :videoId="info.videoId" @checkRecVideo="checkRecVideo" />
  </div>
</template>
<style lang="less" scoped>
  .introduction {
    width: 372px;
    margin: 20px auto 0;
    .info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .logo {
        width: 40px;
        height: 40px;
      }
      .desc {
        flex: 1;
        text-align: left;
        margin-left: 10px;
        .name {
          font-family: PingFangSC-Medium;
          font-size: 14px;
          color: #ffffff;
        }
        .times {
          font-family: PingFangSC-Regular;
          font-size: 9px;
          color: #a4a4b2;
          letter-spacing: 0.32px;
          span {
            margin-left: 4px;
          }
        }
      }
      .atten {
        width: 68px;
        height: 26px;
        border-radius: 4px;
        background: #b93fff;
        color: #ffffff;
        line-height: 26px;
        text-align: center;
        font-size: 14px;
      }
      .attention {
        background: #2c263f;
      }
    }
    .title {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #eeefee;
      letter-spacing: 0.5px;
      margin-top: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      overflow: hidden;
      /*! autoprefixer: off */
      -webkit-box-orient: vertical;
    }
  }
</style>
