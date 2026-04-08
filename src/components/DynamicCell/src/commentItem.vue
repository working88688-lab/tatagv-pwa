<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-07 11:31:42
 * @Description: 
-->
<template>
  <div class="commentItem" @click.stop="handleReplay()">
    <lazy-component>
      <Image
        :src="item.logo"
        :isAvatar="true"
        class="avatar"
        :style="{
          width: item.parentId ? size24 : size40,
          height: item.parentId ? size24 : size40,
          marginRight: size10,
        }"
      />
    </lazy-component>
    <div class="container">
      <div class="mainComment">
        <div class="box" :style="{ marginRight: size10 }">
          <div class="user">
            <div class="nickName">
              <span class="name">{{ item.nickName }}</span>
            </div>
            <button class="like" :style="{ fontSize: size12 }" @click.stop="setLike()">
              <img
                :src="item.isLike ? likeIcon : unlikeIcon"
                class="likeIcon"
                :style="{ width: size16 }"
              />
              <span>{{ item.fakeLikes }}</span>
            </button>
          </div>
          <div class="text" style="text-align: left">
            <span v-if="item.beUserName">回复 {{ item.beUserName }}：</span>
            <span>{{ item.content }}</span>
          </div>
          <div class="bottom" style="text-align: left">
            <button v-if="!item.parentId" class="replayBtn" @click.stop="getReplay"
              >{{ item.replyNum ? item.replyNum : '' }}回复<Icon name="arrow"
            /></button>
            <span class="time">{{ format(item.createdAt) }}</span>
          </div>
        </div>
      </div>
      <div v-if="item.reply" class="reItem"><slot /></div>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'CommentItem',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Icon } from 'vant'
  import Image from '/@/components/Pic/index.vue'
  import likeIcon from '/@/assets/community/ic_like_yes.png'
  import unlikeIcon from '/@/assets/community/ic_like_no.png'
  import { appStore } from '/@/store/modules/app'
  import { useVipIcon } from '/@/hooks/community/useHooks'
  import { useComputedStyle, useAdaptPx, useAdaptSpacing } from '/@/hooks/web/useComputedStyle'
  import Moment from 'moment'
  Moment.locale('zh-cn')

  const props = defineProps<{
    item: { [propName: string]: any }
    target: { [propName: string]: any }
  }>()

  const emits = defineEmits<{
    (event: 'getReplay'): void
    (event: 'replay'): void
    (event: 'like'): void
  }>()

  const format = (val: any) => {
    return Moment(val).format('MM-DD')
  }

  const commentBoxPaddingStyle = computed(() => useAdaptSpacing(16, 0, 16, 0))
  const commentListPaddingStyle = computed(() => useAdaptSpacing(0, 16, 0, 16))
  const size10 = computed(() => useAdaptPx(10))
  const size40 = computed(() => useAdaptPx(40))
  const size20 = computed(() => useAdaptPx(20))
  const size18 = computed(() => useAdaptPx(17))
  const size15 = computed(() => useAdaptPx(15))
  const size12 = computed(() => useAdaptPx(12))
  const size16 = computed(() => useAdaptPx(16))
  const size24 = computed(() => useAdaptPx(24))
  const size35 = computed(() => useAdaptPx(35))

  const userInfo = computed(() => appStore.getUserInfoState)
  const domain = computed(() => userInfo.value.imgDomain)

  const getReplay = () => {
    emits('getReplay')
  }

  const handleReplay = () => {
    emits('replay')
  }

  const setLike = () => {
    emits('like')
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  button {
    background: none;
    border: none;
    outline: none;
  }
  .commentItem {
    width: 100%;
    display: flex;
    margin-top: 10px;
    .avatar {
      // width: 0.4rem;
      // height: 0.4rem;
      // margin-right: 0.1rem;
      border-radius: 50%;
      overflow: hidden;
    }
    .container {
      flex: 1;
      display: flex;
      flex-direction: column;
      font-family: PingFangSC-Regular;
      // align-items: center;
      .mainComment {
        width: 100%;
        display: flex;
        align-items: flex-start;
        .box {
          flex: 1;
          font-size: 12px;
          color: #fff;
          // margin-right: 0.1rem;
          .user {
            text-align: left;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .nickName {
              display: flex;
              align-items: center;
              color: #fff;
              font-size: 12px;
              margin-bottom: 2px;
              span {
                margin-right: 8px;
              }
            }
          }
          .text {
            color: rgba(255, 255, 255, 0.6);
          }
          .bottom {
            display: flex;
            align-items: center;
            margin-top: 5px;
            color: rgba(255, 255, 255, 0.6);
            .replayBtn {
              height: 26px;
              padding: 0 10px;
              border-radius: 13px;
              display: flex;
              justify-content: center;
              align-items: center;
              background: rgba(255, 255, 255, 0.1);
              margin-right: 15px;
            }
          }
        }
        .like {
          display: flex;
          align-items: center;
          font-family: PingFangSC-Regular;
          // font-size: 0.12rem;
          color: #959595;
          span {
            margin-left: 3px;
            color: #959595;
          }
        }
      }
    }
  }
  .reItem {
    background: rgba(255, 255, 255, 0.1);
    margin-top: 5px;
    border-radius: 5px;
    padding-left: 5px;
    padding-bottom: 5px;
    .commentItem {
      .avatar {
        overflow: hidden;
      }
    }
  }
</style>
