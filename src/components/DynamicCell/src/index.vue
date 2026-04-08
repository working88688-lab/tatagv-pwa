<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-27 17:06:52
 * @Description: 
-->
<template>
  <div class="dynamicItem" @click="showDetails">
    <div class="user">
      <Image :isAvatar="true" :src="data.logo" class="avatar" />
      <div class="info">
        <div class="top">
          <span class="name">{{ data.nickName }}</span>
          <img v-if="data.vipType != 0" :src="useVipIcon(data.vipType)" class="vip" />
        </div>
        <div class="bottom">
          <img class="addressIco" src="/@/assets/community/ic_address.png" />
          <span class="city">{{ data.cityName || '未知地区' }}</span>
          <span class="time">{{ format(data.createdAt) }}</span>
        </div>
      </div>
      <button
        class="attention"
        :class="{ attentioned: data.isAttention }"
        @click.stop="setAttention(data)"
      >
        {{ data.isAttention ? '已关注' : '关注' }}
      </button>
    </div>
    <div class="container">
      <div ref="text" class="textBox" :class="{ hideAll: !showAll }">
        <img v-if="data.topDynamic" src="/@/assets/community/ic_top.png" class="isTop" />
        {{ data.content }}
      </div>
      <div v-if="muchText" class="showAllBtn" @click.stop="showAll = !showAll">
        <p
          >{{ showAll ? '收起' : '展开' }}
          <img src="/@/assets/community/ic_curtain.png" :class="{ isopened: showAll }"
        /></p>
      </div>
      <div class="media">
        <ImgDynamic
          v-if="(data.dynamicType == 1 || data.dynamicType == 4) && data.dynamicImg"
          :data="data.dynamicImg"
          :dynamicId="data.dynamicId"
        />
        <VideoDynamic
          v-else-if="data.dynamicType == 2"
          :data="data.video"
          :dynamicId="data.dynamicId"
        />
        <AdsDynamic
          v-else-if="data.dynamicType == 3"
          :img="data.dynamicImg"
          :jumpType="data.jumpType"
          :jumpUrl="data.jumpUrl"
        />
      </div>
      <div class="foot">
        <button class="commentSum">
          <img src="/@/assets/community/ic_watchs.png" />
          {{ data.fakeWatchTimes }}
        </button>
        <button class="likeSum" @click.stop="dynamicLike">
          <img :src="data.isLike ? like : unlike" />
          {{ data.fakeLikes }}
        </button>
        <!-- <button class="share" @click.stop="share">
          <img src="/@/assets/community/ic_share.png" />
          <span>分享</span>
        </button> -->
      </div>
    </div>
  </div>
  <!-- <Popup
    v-model:show="commentShow"
    teleport="body"
    position="bottom"
    :round="true"
    :style="{ height: '70%', background: '#212121' }"
  >
    <Comment v-if="commentShow" :data="comTarget" @commeneded="commeneded" />
  </Popup> -->
</template>

<script lang="ts">
  import { DynamicListItem } from '/@/models/community'
  import { ShareAndSpreadPageEnum, DynamicDetailsPageEnum } from '/@/enums/pageEnum'
  export default {
    name: 'DynamicCell',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Toast, Icon, Popup } from 'vant'
  // import { Image } from '/@/components/Image'
  import Image from '/@/components/Pic/index.vue'
  import { useAttention, setDynamicLike, setDynamicUnlike } from '/@/apiFetchHooks/community'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import { VipCenterPageEnum } from '/@/enums/pageEnum'
  import like from '/@/assets/community/ic_like_active.png'
  import unlike from '/@/assets/community/ic_like.png'
  import { useVipIcon, useNumFormat } from '/@/hooks/community/useHooks'
  import AdsDynamic from './AdsDynamic.vue'
  import ImgDynamic from './ImgDynamic.vue'
  import VideoDynamic from './VideoDynamic.vue'
  // import Comment from './comment.vue'
  import Moment from 'moment'
  Moment.locale('zh-cn')

  const props = defineProps<{
    data: DynamicListItem
    details?: boolean
  }>()

  const emits = defineEmits<{
    (event: 'attentioned', userId: number): void
    (event: 'setCoteries', id: string): void
  }>()

  const format = (val: any) => {
    return Moment(val).format('MM-DD')
  }

  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const domain = computed(() => userInfo.value.imgDomain)
  const muchText = ref(false)
  const showAll = ref(true)
  const text = ref<any>(null)
  const commentShow = ref(false)
  const comTarget = computed(() => {
    return {
      targetId: props.data.dynamicId,
      userId: props.data.userId,
    }
  })

  const dynamicLike = async () => {
    const action = props.data.isLike ? setDynamicUnlike : setDynamicLike
    const res = await action({ dynamicId: props.data.dynamicId })
    if (props.data.isLike) {
      props.data.isLike = false
      props.data.fakeLikes--
    } else {
      props.data.isLike = true
      props.data.fakeLikes++
    }
  }

  const setAttention = async (item: DynamicListItem) => {
    const res = await useAttention({ toUserId: item.userId, attention: !item.isAttention })
    props.data.isAttention = !props.data.isAttention
    // emits('attentioned', item.userId)
  }

  const toComment = (item: any) => {
    if (props.details) return
    commentShow.value = true
  }

  const commeneded = (dynamicId: number) => {
    props.data.commentNum++
  }

  const share = () => {
    router.push(ShareAndSpreadPageEnum.jump)
  }

  const showDetails = (item: any) => {
    // if (props.details) return
    // router.push(`${DynamicDetailsPageEnum.jump}${props.data.dynamicId}`)
    // const videos = document.getElementsByTagName('video')
    // for (var j = videos.length - 1; j >= 0; j--) {
    //   videos[j].pause()
    // }
  }

  onMounted(() => {
    if (text.value.offsetHeight >= 150) {
      showAll.value = false
      muchText.value = true
    }
  })
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  img {
    display: inline-block;
  }

  button {
    background: none;
    border: none;
    outline: none;
  }

  .dynamicItem {
    width: 100%;
    // border-radius: 10px;
    margin-bottom: 15px;
    padding: 10px 0 20px 0;
    color: #666;
    border-bottom: 5px solid #e9eaf0;

    .user {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;

      .avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        overflow: hidden;
      }

      .info {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        margin-left: 8px;
        font-family: PingFangSC-Semibold;
        color: #333;
        font-size: 15px;

        .top {
          width: 100%;
          display: flex;
          align-items: center;

          img {
            width: 40px;
            margin-left: 5px;
          }
        }
        .bottom {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          font-family: PingFangSC-Regular;
          color: #999;
          font-size: 12px;
          .addressIco {
            width: 10px;
            margin-right: 5px;
          }
          .time {
            margin-left: 10px;
          }
        }
      }
      button {
        width: 56px;
        height: 26px;
        background: #f5008d;
        border-radius: 16px;
        font-family: PingFangSC-Medium;
        font-size: 13px;
        color: #ffffff;
        letter-spacing: 0;
      }
      .attentioned {
        background: #e9eaf0;
        color: #999;
      }
    }

    .container {
      font-family: PingFangSC-Regular;
      color: #666;
      font-size: 14px;

      .textBox {
        width: 100%;
        text-align: left;
        white-space: pre-line;
        line-height: 30px;

        .isTop {
          width: 18px;
          margin-right: 2px;
          position: relative;
          top: 4px;
        }
      }

      .hideAll {
        height: 120px;
        overflow: hidden;
      }
      .showAllBtn {
        display: flex;
        justify-content: flex-end;
        p {
          display: flex;
          font-family: PingFangSC-Medium;
          font-size: 14px;
          color: #333333;
          display: flex;
          align-items: center;
          img {
            width: 11px;
            margin-left: 2px;
          }
          .isopened {
            transform: rotate(180deg);
          }
        }
      }

      .media {
        padding: 5px 0;
      }

      .foot {
        width: 100%;
        // padding: 0 10px;
        display: flex;
        // justify-content: space-between;
        align-items: center;
        font-family: PingFangSC-Regular;
        color: #999;
        font-size: 12px;
        margin-top: 10px;

        button {
          display: flex;
          align-items: center;
          color: #999;

          img {
            width: 20px;
            margin-right: 5px;
          }
        }
        button:first-child {
          margin-right: 22px;
        }
      }
    }
  }
</style>
