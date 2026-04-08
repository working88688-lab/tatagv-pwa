<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/portray/index.vue
 * @Date: 2023-03-03 17:19:15
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 14:09:56
 * @Description: 
-->
<script lang="ts">
  export default {
    name: PortrayDetailPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { computed, ref } from 'vue'
  import {
    useFetchPortrayBuyPicture,
    useFetchPortrayDetail,
    useFetchPortrayFavorite,
  } from '/@/apiFetchHooks/portray'
  import {
    PortrayDetailPageEnum,
    UserWalletPageEnum,
    VipCenterPageEnum,
    ShareAndSpreadPageEnum,
  } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { Swipe, SwipeItem, Toast } from 'vant'
  import { Image } from '/@/components/Image'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'

  const props = defineProps<{
    id: string
  }>()
  const router = useRouter()

  const { data, run } = useFetchPortrayDetail(props.id)
  const isFavActionIng = ref(false)

  const isFree = computed(() => {
    if (!data.value?.data) return false
    if (data.value.data.picType === 0) return true
    if (data.value.data.picType === 1) return appStore.getUserIsVipStatus
    if (data.value.data.picType === 2) return data.value.data.bought
  })

  async function favoriteAction() {
    isFavActionIng.value = true
    await useFetchPortrayFavorite({
      favorite: !data.value!.data.favorite,
      portrayPicId: data.value!.data.portrayPicId,
    })
    isFavActionIng.value = false
    data.value!.data.favorite = !data.value?.data.favorite
  }

  async function buyAction() {
    if (appStore.getUserAssets.gold < data.value!.data.price) {
      Toast.fail({
        message: '余额不足,请充值',
      })
      router.push(UserWalletPageEnum.path)
      return
    }
    const { data: result } = await useFetchPortrayBuyPicture(data.value!.data.portrayPicId)
    if (result.value) {
      run()
      Toast.success({
        message: '购买成功~',
      })
    }
  }
</script>

<template>
  <Page class="dddddd" :loading="false">
    <button class="back" @click="router.back"></button>
    <main v-if="data?.data?.imgList?.length">
      <Swipe class="my-sw" :showIndicators="false">
        <SwipeItem v-for="(img, idx) in data.data.imgList">
          <div class="pic" :isfree="isFree">
            <Image :src="`${data.domain}${img}`" width="" fit="contain" />
            <div class="filter" v-if="!isFree && idx > 1"></div>
            <div class="noview" v-if="!isFree && idx > 1">
              <p class="type">
                <span>试看已结束</span>
                <span>{{
                  data.data.picType === 1
                    ? '开通会员可观看所有图片哦,邀请好友可得会员'
                    : '该写真为用户上传的金币写真,购买后永久观看'
                }}</span>
                <span class="actions" v-if="data.data.picType === 1">
                  <RouterLink :to="ShareAndSpreadPageEnum.jump" class="share">邀请好友</RouterLink>
                  <RouterLink :to="VipCenterPageEnum.jump" class="openvip">开通会员</RouterLink>
                </span>
                <span class="actions" v-else-if="data.data.picType === 2">
                  <a href="javascript:;" @click="buyAction" class="share"
                    >{{ data.data.price }}金币购买</a
                  >
                </span>
              </p>
            </div>
          </div>
        </SwipeItem>
        <template #indicator="{ active, total }">
          <div class="custom-indicator"> {{ active + 1 }}/{{ total }} </div>
        </template>
      </Swipe>
    </main>
    <button
      class="favorite van-safe-area-bottom"
      :disabled="isFavActionIng"
      :isfav="data?.data?.favorite"
      @click="favoriteAction"
      >{{ data?.data?.favorite ? '已收藏' : '点击收藏该写真' }}</button
    >
  </Page>
</template>

<style lang="less" scoped>
  .back {
    position: fixed;
    top: 20px;
    left: 20px;
    width: 4vw;
    height: 8vw;
    padding: 0 !important;
    outline: none;
    border: none;
    background: url('/@/assets/ic_back.png') no-repeat center center / 100% auto;
    z-index: 1;
  }

  main {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 50px;

    .my-sw {
      height: 100%;
    }

    .custom-indicator {
      position: absolute;
      left: 50%;
      transform: translate3d(-50%, 0, 0);
      padding: 5px 14px;
      bottom: 30px;
      border-radius: 15px;
      background: rgba(37, 37, 37, 0.5);
      text-align: center;
      font-size: 12px;
      color: #ffffff;
      display: grid;
      grid-template: 1fr / auto auto auto;
      align-items: center;

      &::before,
      &::after {
        display: inline-block;
        position: relative;
        content: '';
      }
      &::before {
        width: 13px;
        height: 13px;
        background: url('/@/assets/portray/ic_left.png') no-repeat center center / 100% auto;
        margin-right: 6px;
      }

      &::after {
        width: 18px;
        height: 18px;
        background: url('/@/assets/portray/ic_right.png') no-repeat center center / 100% auto;
        margin-left: 6px;
      }
    }

    div.pic {
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      bottom: 0;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;

      .filter {
        position: absolute;
        filter: blur(10px);
        top: 0;
        right: 0;
        left: 0;
        bottom: 0;
        z-index: 1;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }

      .noview {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 2;
        p {
          margin: 0;
          padding-top: 40vh;
          font-size: 14px;
          color: #ffffff;
          z-index: 2;

          span {
            display: block;
            margin-bottom: 12px;
            a {
              display: inline-block;
              border-radius: 18px;
              overflow: hidden;
              padding: 6px 12px;
              font-size: 16px;
            }
          }

          span.actions {
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;

            .share {
              color: #0c0935;
              background: #fee041;
              margin-right: 12px;
            }

            .openvip {
              background: #b93fff;
              color: #ffffff;
              margin-left: 12px;
            }
          }
        }
      }
    }
  }

  @supports (bottom: env(safe-area-inset-bottom)) {
    main {
      bottom: calc(env(safe-area-inset-bottom) + 50px);
    }
  }

  .favorite {
    display: inline-block;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    height: 50px;
    line-height: 50px;
    outline: none;
    background: #2c263f;
    color: #ffffff;
    font-size: 14px;
    text-align: center;
    border: none;

    &::before {
      display: inline-block;
      width: 21px;
      height: 20px;
      margin: 0 4px -4px 0;
      content: '';
      position: relative;
      background: url('/@/assets/portray/ic_fav_0.png') no-repeat center center / 100% auto;
    }

    &[isfav='true']::before {
      background: url('/@/assets/portray/ic_fav_1.png') no-repeat center center / 100% auto;
    }
  }
</style>
