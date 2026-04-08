<script lang="ts">
  import { VideoType } from '/@/models/video'
  import { appStore } from '/@/store/modules/app'
  import { computed, onMounted, ref, watch } from 'vue'
  import { useCehckVideoCanPlay, useFetchAddStatisticsTimes } from '/@/apiFetchHooks/sys/play'
  import router from '/@/router'
  import {
    ShareAndSpreadPageEnum,
    ShortVideoTagPageEnum,
    StudioInfoPageEnum,
    UserWalletPageEnum,
    VipCenterPageEnum,
  } from '/@/enums/pageEnum'
  import { Popup, Toast } from 'vant'
  import { shortVideoStore } from '/@/store/modules/shortVideo'
  import Comment from '/@/views/play/coms/comment.vue'

  export default {
    name: 'VideoItem',
  }
</script>

<script lang="ts" setup>
  import { Avatar } from '/@/components/Avatar'
  import useNumberFormat from '/@/hooks/web/useNumberFormat'
  import VideoTip from './VideoTip.vue'
  import { NoCacheImg1 } from '/@/components/NoCacheImg1'
  import { homePageStore } from '/@/store/modules/home'
  import { useFetchChangeLike, useFetchChangeAttention } from '/@/views/wonderful/hooks'
  const props = defineProps<{
    video: VideoType
    canWatch:boolean
  }>()
  const emits = defineEmits<{
    (event: 'changeIsLike', videoId: number): void
    (event: 'changeIsAttention', videoId: number): void
  }>()


  const checkCanWatched = ref(false)

  const isViewComment = ref(false)

  const isRenderTeleport = ref(false)

  const tryWatched = computed(() => shortVideoStore.tryWatchEndVideoId === props.video.videoId)

  function onCloseCommentPopup() {
    isViewComment.value = false
  }

  function onViewCommentPouup() {
    isViewComment.value = true
  }

  const changeLike = () => {
    useFetchChangeLike(props.video)
  }
  const changeAttention = () => {
    useFetchChangeAttention(props.video)
  }
  function jumppppp() {
    router.push({
      path: `${StudioInfoPageEnum.jump}${props.video.userId}`,
    })
  }

  function jump2Tag(tag: string) {
    router.push({
      path: `${ShortVideoTagPageEnum.jump}${tag}`,
    })
  }

  async function buyAction() {
    if (appStore.getUserAssets.gold < props.video.price) {
      Toast.fail({
        message: '余额不足,请充值',
      })
      router.push(UserWalletPageEnum.path)
      return
    }
    await appStore.fetchTranBuyVideo({
      videoId: props.video.videoId,
    })
    homePageStore.commitAcitveVideo(props.video.videoId)
  }

  watch(
    () => tryWatched.value,
    (v) => {
      if (v) {
        isRenderTeleport.value = true
      }
    }
  )
</script>

<template>
  <section class="vitem">
    <div class="actions1" @click.stop>
      <a
        href="javascript:;"
        class="gold"
        v-if="video.videoType === 2 && !canWatch"
        @click.self="buyAction"
      >
        {{ `${video.price}金币观看完整版` }}
      </a>
      <RouterLink
        :to="`${VipCenterPageEnum.path}`"
        class="vipppp"
        v-else-if="video.videoType === 1 && !canWatch"
      >
        开通VIP观看完整版
      </RouterLink>
      <h6 class="nickname" @click.self="() => {}">@{{ video.nickName }}</h6>
      <h6 class="title" @click.self="() => {}">{{ video.title }}</h6>
      <div class="tags deee">
        <span v-for="tag in video.tagTitles" :t="tag" @click.self="jump2Tag(tag)">{{ tag }}</span>
      </div>
    </div>
    <div class="actions2">
      <a href="javascript:;" class="vtr" :isattention="video.attention" @click.self="jumppppp">
        <Avatar :src="video.logo" />
        <span @click.self="changeAttention" v-if="!video.attention"></span>
      </a>
      <a href="javascript:;" class="like" @click.self="changeLike" :islike="video.isFavorite">
        {{ useNumberFormat(video.fakeFavorites) }}
      </a>
      <a href="javascript:;" class="comment" @click.self="onViewCommentPouup"> 评论 </a>
      <RouterLink :to="`${ShareAndSpreadPageEnum.path}`" class="share">{{
        video.fakeShareNum
      }}</RouterLink>
    </div>
    <Popup
      teleport="body"
      position="bottom"
      :show="true"
      :round="true"
      :style="{ height: '70%', background: '#14151D' }"
      @close="onCloseCommentPopup"
      v-if="isViewComment"
    >
      <div class="commNum">全部{{ video.commentNum || 0 }}条</div>
      <Comment :target="video" @close="onCloseCommentPopup" @commeneded="onCloseCommentPopup" />
    </Popup>
  </section>
</template>

<style lang="less" scoped>
  .vitem {
    height: 100%;
    overflow: hidden;
    color: #ffffff;
    z-index: 100;
    position: relative;
  }

  .mask-box {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
    font-size: 0;
    overflow: hidden;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    & > div.van-image {
      display: block !important;
    }
  }

  .player-box {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
    font-size: 0;
    overflow: hidden;
    z-index: 101;
  }

  .commNum {
    height: 58px;
    background: #1d1e21;
    box-shadow: 0 2px 6px 0 rgba(5, 5, 5, 0.27);
    border-radius: 18px 18px 0 0;
    line-height: 58px;
    font-family: PingFangSC-Regular;
    font-size: 20px;
    color: #ffffff;
    padding-left: 20px;
    text-align: center;
  }

  // .mask {
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   bottom: 0;
  //   left: 0;
  //   z-index: 899;

  //   &[cover='true'] {
  //     z-index: 400;
  //   }

  //   & > div.van-image {
  //     display: block !important;
  //   }
  // }

  .actions1,
  .actions2 {
    z-index: 900;
    height: 0;
  }

  .actions1 {
    position: absolute;
    left: 12px;
    right: 30%;
    bottom: 90px;
    overflow-y: visible;
    text-align: left;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;

    .tags {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      align-items: flex-start;
      flex-wrap: wrap;
      margin-top: 9px;
      span {
        display: inline-block;
        background: rgba(0, 0, 0, 0.5);
        border-radius: 3px;
        font-size: 12px;
        padding: 0 0.4em;
        color: #ffffff;
        padding: 1px 4px;
        font-weight: 600;
        margin: 0 6px 9px 0;
      }
    }

    h6 {
      font-size: 15px;
      color: #ffffff;
      margin: 9px 0 0 0;
    }

    .nickname {
      font-size: 16px;
      color: #ffffff;
      letter-spacing: 0;
      text-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
    }

    a {
      margin-top: 9px;
      display: inline-block;
      padding: 4px 9px;
      background-color: rgba(0, 0, 0, 0.4);
      color: #ffffff;
      font-size: 12px;
      border-radius: 4px;
    }

    a.gold {
      background-image: linear-gradient(90deg, #d47fff 0%, #8911c7 100%);
    }
    a.vipppp {
      background-image: linear-gradient(135deg, #fccf31 0%, #f55555 100%);
    }
  }

  .actions2 {
    position: absolute;
    right: 6px;
    bottom: 90px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;

    & > a {
      display: block;
      outline: none;
      border: none;
      background: none;
      color: #ffffff;
      position: relative;
      margin: 0px auto 0;
      font-size: 12px;
      text-align: center;
    }

    .vtr {
      font-size: 0;
      & > div {
        height: 46px !important;
        width: 46px !important;
      }

      span {
        display: inline-block;
        position: absolute;
        width: 34px;
        height: 16px;
        left: 50%;
        bottom: 0;
        transform: translate3d(-50%, 8px, 0);
        z-index: 2;
      }
      &[isattention='false'] span {
        background: url('/@/assets/wonderful/icon_attention_0.png') no-repeat center center / 100%
          auto;
      }

      &::after {
        display: inline-block;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        border-radius: 100%;
        overflow: hidden;
        border: solid 1px #ffffff;
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
      }
    }

    .like,
    .comment,
    .share {
      display: grid;
      grid-template: 1fr 1fr / 1fr;
      justify-content: center;
    }

    .like::before,
    .comment::before,
    .share::before {
      display: inline-block;
      width: 30px;
      height: 30px;
      content: '';
      margin: 0 auto 4px;
    }

    .like {
      margin-top: 28px;
    }

    .like[islike='true']::before {
      background: url('/@/assets/wonderful/ic_fav_1.png') no-repeat center center / 100% auto;
    }

    .like[islike='false']::before {
      background: url('/@/assets/wonderful/ic_fav_0.png') no-repeat center center / 100% auto;
    }

    .comment::before {
      background: url('/@/assets/wonderful/ic_comment.png') no-repeat center center / 100% auto;
    }

    .share::before {
      background: url('/@/assets/wonderful/icon_share.png') no-repeat center center / 100% auto;
    }
  }

  @supports (bottom: env(safe-area-inset-bottom)) {
    .actions1 {
      bottom: calc(30px);
    }

    .actions2 {
      bottom: calc(30px);
    }
  }
</style>
