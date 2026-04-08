<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-22 10:42:47
 * @Description: 
-->
<template>
  <div class="commentItem" @click.stop="handleReplay">
    <div class="userLogo">
      <lazy-component>
        <Image
          :src="item.logo"
          :isAvatar="true"
          class="avatar"
          :class="{ repLogo: item.parentId ? true : false }"
        />
      </lazy-component>
      <lazy-component v-if="item.avatarFrame" class="frame">
        <Image
          :isAvatar="true"
          :src="item.avatarFrame"
          class="avatar"
          :class="{ repLogo: item.parentId ? true : false }"
        />
      </lazy-component>
    </div>
    <!-- <lazy-component>
      <Image :src="item.logo || ''" :isAvatar="true" class="avatar" />
    </lazy-component> -->
    <div class="container">
      <div class="mainComment">
        <div class="box">
          <div class="user">
            <span class="name">{{ item.nickName }}</span>
            <span class="self" v-if="item.userId == target.userId">作者</span>
            <img :src="useVipIcon(item.vipType)" />
          </div>
          <div class="text">
            <span v-if="item.beUserName">回复 {{ item.beUserName }}：</span>
            <span>{{ item.content }}</span>
          </div>
          <div class="bottom">
            <span>{{ format(item.createdAt) }}</span>
            <div v-if="!item.parentId" class="replayBtn" @click.stop="getReplay(item.replyNum)"
              >{{ item.replyNum ? item.replyNum : '' }}回复</div
            >
          </div>
        </div>
        <button class="like" @click.stop="setLike">
          <img :src="item.isLike ? likeIcon : unlikeIcon" class="likeIcon" />
          <span>{{ item.fakeLikes }}</span>
        </button>
      </div>
      <div class="reItem" v-if="item.reply?.length"><slot /></div>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'CommentItem',
  }
</script>

<script lang="ts" setup>
  import Image from '/@/components/Pic/index.vue'
  import likeIcon from '/@/assets/sys/ic_approve_btn.png'
  import unlikeIcon from '/@/assets/sys/ic_approve_btn_no.png'
  import ic_ty from '/@/assets/common/ic_five.png'
  import ic_yue from '/@/assets/common/ic_yue.png'
  import ic_ji from '/@/assets/common/ic_ji.png'
  import ic_byear from '/@/assets/common/ic_byear.png'
  import ic_year from '/@/assets/common/ic_year.png'
  import ic_svip from '/@/assets/common/ic_svip.png'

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

  const getReplay = (v: number) => {
    if (v) {
      emits('getReplay')
    } else {
      emits('replay')
    }
  }

  const handleReplay = () => {
    emits('replay')
  }

  const setLike = () => {
    emits('like')
  }
  function useVipIcon(v: number) {
    switch (v) {
      case 2:
        return ic_ty
      case 3:
        return ic_yue
      case 4:
        return ic_ji
      case 5:
        return ic_byear
      case 6:
        return ic_year
      case 7:
        return ic_svip
      default:
        return ''
    }
  }
</script>

<style lang="less" scoped>
  button {
    background: none;
    border: none;
    outline: none;
  }
  .commentItem {
    width: 100%;
    display: flex;
    margin-top: 10px;
    .userLogo {
      position: relative;
      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 10px;
      }
      .repLogo {
        width: 24px;
        height: 24px;
      }
      .frame {
        position: absolute;
        top: 0;
      }
    }

    .container {
      flex: 1;
      display: flex;
      flex-direction: column;
      font-family: PingFangSC-Regular;
      .mainComment {
        width: 100%;
        display: flex;
        align-items: flex-start;
        .box {
          flex: 1;
          font-size: 12px;
          color: #333;
          .user {
            display: flex;
            align-items: center;
            font-size: 12px;
            padding-left: 8px;
            .name {
              font-family: PingFangSC-Semibold;
              font-size: 14px;
              color: #9c9aa9;
            }
            span {
              margin-right: 8px;
            }
            .self {
              background-image: linear-gradient(94deg, #f771a3 0%, #f782a9 100%);
              border-radius: 3px;
              padding: 0px 3px;

              font-size: 9px;
              color: #ffffff;
            }
            img {
              height: 15px;
            }
          }
          .bottom {
            margin-top: 5px;
            font-family: PingFangSC-Regular;
            font-size: 10px;
            color: #9c9aa9;
            letter-spacing: 0;
            display: flex;
            padding-left: 8px;
          }
          .replayBtn {
            height: 16px;
            line-height: 16px;
            color: #999999;
            background: #fff;
            border-radius: 8px;
            padding: 0 8px;
            margin-left: 8px;
          }
          .text {
            padding-left: 8px;
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #fefffe;
            letter-spacing: 0;
            margin-top: 3px;
          }
        }
        .like {
          display: flex;
          align-items: center;
          font-family: PingFangSC-Regular;
          color: #999;
          flex-direction: column;
          align-items: center;
          padding-top: 7px;
          img {
            width: 14px;
          }
        }
      }
    }
  }
  .reItem {
    padding: 10px;
    background: #fff;
    margin-top: 5px;
    border-radius: 6px;
  }
</style>
