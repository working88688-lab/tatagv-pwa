<!--
* @Author: yin_shi_1251
 * @FilePath: /nantong/src/views/mine/index.vue
 * @Date: 2021-12-21 11:44:27
 * @LastEditors: wdz
 * @LastEditTime: 2025-08-09 16:06:56
 * @Descriptio: 我的
-->
<script lang="ts">
  import { Dialog, Toast } from 'vant'
  import { computed, onMounted, reactive, ref, watch } from 'vue'
  import { AiNewPageEnum } from '../aiIframe/enums/pageEnum'
  import { MinePageEnum } from '/@/enums/pageEnum'
  import { useInnerJump, useUnknownJump } from '/@/hooks/web/useAdJump'
  import { activityStore } from '/@/store/modules/activity'

  export default {
    name: MinePageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { useRouter } from 'vue-router'
  import { useFetchCustomer } from '/@/apiFetchHooks/sys/customer'
  import { getH5Url } from '/@/apiFetchHooks/sys/sys'
  import appcenter from '/@/assets1/mine/appcenter.png'
  import buy from '/@/assets1/mine/buy.png'
  import joinchat from '/@/assets1/mine/join_group.png'
  import online from '/@/assets1/mine/online_service.png'
  import setting from '/@/assets1/mine/setting.png'
  import watchhis from '/@/assets1/mine/watchhis.png'
  import works from '/@/assets1/mine/works.png'
  import { Avatar } from '/@/components/Avatar'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import {
    FansPageEnum,
    FocusOnPageEnum,
    JoinChatPageEnum,
    LoginPageEnum,
    MessageCenterPageEnum,
    MineBuyPageEnum,
    MineLikePageEnum,
    MineWatchHistoryPageEnum,
    MineworksPageEnum,
    SettingPageEnum,
    ShareAndSpreadPageEnum,
    UserWalletPageEnum,
    VipCenterPageEnum,
  } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { appStore } from '/@/store/modules/app'

  import Moment from 'moment'
  import f from '/@/assets1/mine/level/forever.png'
  import m from '/@/assets1/mine/level/month.png'
  import q from '/@/assets1/mine/level/quater.png'
  import y from '/@/assets1/mine/level/year.png'
  import { useNumFormat } from '/@/hooks/community/useHooks'
  Moment.locale('zh-cn')
  const format = (val: any) => Moment(val).format('YYYY.MM.DD')

  const activity = computed(() => activityStore.getHomePageActivity)
  function handleJump() {
    if (activity.value?.jumpType === 1 && activity.value?.actUrl) {
      useInnerJump(activity.value.actUrl)
    } else {
      useUnknownJump(activity.value?.actUrl ?? '')
    }
  }

  const vip_icons = reactive<any>({
    3: m,
    4: q,
    5: y,
    6: f,
  })

  const userInfo = computed(() => appStore.getUserInfoState)
  const { data: customerUrl } = useFetchCustomer()
  const router = useRouter()
  const h5Url = ref('')

  const boxItems = ref([
    { icon: works, title: '作品管理', path: MineworksPageEnum.path },
    { icon: buy, title: '我的购买', path: MineBuyPageEnum.path },
    { icon: watchhis, title: '观看记录', path: MineWatchHistoryPageEnum.path },
    { icon: appcenter, title: '应用中心', path: '应用中心' },
    { icon: online, title: '人工客服', path: '在线客服' },
    { icon: joinchat, title: '官方聊骚群', path: JoinChatPageEnum.path },
    { icon: setting, title: '我的设置', path: SettingPageEnum.path },
  ])

  onMounted(() => {
    getH5UrlData()
    appStore.updateUserBaseInfo()
  })

  const getH5UrlData = async () => {
    const { url } = await getH5Url()
    h5Url.value = url
  }

  const openCustomer = () => {
    // @ts-ignore
    window.location = customerUrl.value?.signUrl
  }

  function item_action(path: string) {
    if (path === '应用中心') {
      if (h5Url.value) {
        window.open(h5Url.value)
      } else {
        Toast('暂无应用')
      }
      return
    } else if (path === '在线客服') {
      openCustomer()
      return
    } else if (path === '博主认证') {
      Toast('请联系在线客服进行认证！')
      return
    }
    router.push({ path: path })
  }

  function vipTypeText() {
    switch (userInfo.value.vipType) {
      case 3:
        return '月卡'
      case 4:
        return '季卡'
      case 5:
        return '年卡'
      case 6:
        return '永久卡'
      default:
        return '月卡'
    }
  }
  function handleAi() {
    appStore.actionAiEntranceConfig()
    router.push({
      path: AiNewPageEnum.path,
    })
  }
  const needBind = computed(() => appStore.getIsNeedBindMobile)

  watch(
    () => needBind.value,
    (v) => {
      if (v) {
        setTimeout(() => {
          Dialog.confirm({
            title: '检测到您未注册账号及密码',
            message: '为了方便您找回账号及密码，请前往注册账号及密码!',
            confirmButtonText: '确定',
          })
            .then(async () => {
              router.push(`${LoginPageEnum.jump}`)
            })
            .catch(() => {})
        }, 1500)
      }
    },
    { immediate: true }
  )
</script>

<template>
  <Page :loading="false" class="page">
    <section>
      <div class="info-container">
        <div class="avatar-container">
          <div
            class="avatar"
            @click="item_action(userInfo.account ? SettingPageEnum.path : LoginPageEnum.path)"
          >
            <Avatar :src="userInfo.logo ? userInfo.imgDomain + userInfo.logo : ''" />
          </div>
          <div class="up" v-if="userInfo.blogger">
            <img src="/@/assets1/mine/up.png" alt="" />
          </div>
        </div>
        <div class="center">
          <div class="t">
            <span class="nickname">{{ userInfo.nickName }}</span>
            <div class="vip-icon" v-if="userInfo.vipType > 0">
              <img :src="vip_icons[userInfo.vipType]" alt="" />
            </div>
          </div>
          <span class="personSign">{{
            userInfo.personSign ? userInfo.personSign : '才不是懒得写签名呢，只是这个人很神秘！'
          }}</span>
        </div>
      </div>
      <div class="count-container">
        <div class="item" @click="item_action(FansPageEnum.path)">
          <span class="value">{{ userInfo.bu ?? 0 }}</span>
          <span class="title">粉丝</span>
          <div class="line"></div>
        </div>

        <div class="item" @click="item_action(FocusOnPageEnum.path)">
          <span class="value">{{ userInfo.ua ?? 0 }}</span>
          <span class="title">关注</span>
          <div class="line"></div>
        </div>

        <div class="item">
          <span class="value">{{ useNumFormat(userInfo.workNum ?? 0) }}</span>
          <span class="title">视频</span>
          <div class="line"></div>
        </div>

        <div class="item" @click="item_action(MineLikePageEnum.path)">
          <span class="value">{{ userInfo.favoritesNum ?? 0 }}</span>
          <span class="title">收藏</span>
        </div>
      </div>
      <div class="vip" @click="item_action(VipCenterPageEnum.path)">
        <div class="container">
          <div class="left">
            <span class="t">{{
              userInfo.vipType > 0 ? '尊贵的' + vipTypeText() + '会员' : 'VIP会员中心'
            }}</span>
            <span class="b">
              {{
                userInfo.vipType > 0
                  ? '到期时间:' + format(userInfo.expiredVip)
                  : '成为会员即可无限观看'
              }}</span
            >
          </div>
          <div class="icon">
            <img src="/@/assets1/mine/vip_y.png" alt="" v-if="userInfo.vipType > 0" />
            <img src="/@/assets1/mine/vip_n.png" alt="" v-else />
          </div>
        </div>
      </div>
      <div class="message_icon" @click="item_action(MessageCenterPageEnum.path)">
        <img src="/@/assets1/mine/message_y.png" alt="" v-if="userInfo.noticeNotReadNum > 0" />
        <img src="/@/assets1/mine/message_n.png" alt="" v-else />
      </div>
    </section>
    <div class="center-wallet">
      <div class="wallet" @click="item_action(UserWalletPageEnum.path)"> </div>
      <div class="invite" @click="router.push({ path: ShareAndSpreadPageEnum.path })"></div>
    </div>
    <div class="ai-entry" @click="handleAi">
      <img src="/@/assets/bg_mine_ai_entry.png" alt="ai入口" />
    </div>
    <div class="activity" v-if="activity && activity.type === 1 && activity.centerPicture">
      <NoCacheImg :src="activity.centerPicture" auth-height @click="handleJump" />
    </div>

    <div class="box-container">
      <div
        class="item"
        v-for="(item, index) in boxItems"
        :key="index"
        @click="item_action(item.path)"
      >
        <div class="icon">
          <img :src="item.icon" alt="" />
        </div>
        <div class="name">{{ item.title }}</div>
      </div>
    </div>
  </Page>
  <div class="ai_entry" @click="handleAi">
    <img src="/@/assets/ai.gif" alt="" />
  </div>
</template>

<style lang="less" scoped>
  .ai_entry {
    position: fixed;
    bottom: 120px;
    right: 15px;
    img {
      width: 70px;
      height: 70px;
    }
  }
  .page {
    padding-bottom: 70px;

    section {
      width: 100%;
      height: 250px;
      background: url('/@/assets1/mine/mine_top_bg.png') no-repeat;
      background-size: 100% 100%;
      position: relative;

      .info-container {
        width: 94%;
        height: 70px;
        margin: 0 auto;
        padding-top: 65px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .avatar-container {
          width: 70px;
          height: 70px;
          border-radius: 35px;
          background-image: linear-gradient(360deg, #d72bff, #9a50ff, #0f00bf);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;

          .avatar {
            width: 67px;
            height: 67px;
            border-radius: 33.5px;
            overflow: hidden;
          }

          .up {
            position: absolute;
            right: 3px;
            bottom: 0px;
            width: 20px;
            height: 20px;

            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        .center {
          margin-left: 10px;
          flex: 1;
          margin-top: 5px;
          height: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;

          .t {
            height: 20px;
            display: flex;
            align-items: center;

            .nickname {
              display: block;
              font-size: 18px;
              color: white;
              text-align: left;
            }

            .vip-icon {
              width: 40px;
              height: 17px;
              margin-left: 8px;

              img {
                width: 100%;
                height: 100%;
              }
            }
          }

          .personSign {
            margin-top: 6px;
            display: block;
            text-align: left;
            font-size: 12px;
            color: white;
          }
        }
      }

      .count-container {
        display: flex;
        margin-top: 5px;

        .item {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 25%;
          height: 70px;
          position: relative;

          span {
            display: block;
          }

          .value {
            font-size: 18px;
            color: white;
          }

          .title {
            font-size: 12px;
            color: #acacb9;
            margin-top: 5px;
          }

          .line {
            position: absolute;
            right: 0;
            height: 20px;
            width: 1px;
            background-image: linear-gradient(
              180deg,
              rgba(245, 245, 245, 0) 2%,
              #eeeeee 54%,
              rgba(231, 231, 231, 0) 100%
            );
            top: 25px;
          }
        }
      }

      .vip {
        width: 94%;
        height: 66px;
        margin: 0 auto;
        margin-top: 10px;
        background: url('/@/assets1/mine/vip_bg.png') no-repeat;
        background-size: 100% 100%;

        .container {
          height: 100%;
          margin-left: 80px;
          height: 66px;
          padding-right: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;

          .left {
            display: flex;
            flex-direction: column;
            justify-content: center;

            span {
              display: block;
              text-align: left;
              color: white;
            }

            .t {
              font-weight: medium;
              font-size: 15px;
            }

            .b {
              font-size: 12px;
              margin-top: 5px;
            }
          }

          .icon {
            width: 97px;
            height: 34px;

            img {
              width: 100%;
              height: 100%;
            }
          }
        }
      }

      .message_icon {
        position: absolute;
        right: 5%;
        top: 35px;
        width: 22px;
        height: 22px;

        img {
          width: 100%;
          height: 100%;
        }
      }
    }

    .center-wallet {
      width: 94%;
      height: 70px;
      margin: 0 auto;
      display: flex;
      margin-top: 45px;
      justify-content: space-between;
      align-items: center;

      .wallet {
        width: 49%;
        height: 100%;
        background: url('/@/assets1/mine/wallet_bg.png') no-repeat;
        background-size: 100% 100%;
        position: relative;
      }

      .invite {
        width: 49%;
        height: 100%;
        background: url('/@/assets1/mine/invite_bg.png') no-repeat;
        background-size: 100% 100%;
      }
    }

    .box-container {
      width: 94%;
      margin: 0 auto;
      margin-top: 10px;
      background: #2a2748;
      border-radius: 10px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);

      padding: 10px 0;

      .item {
        height: 80px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .icon {
          width: 30px;
          height: 30px;

          img {
            width: 100%;
            height: 100%;
          }
        }

        .name {
          font-size: 14px;
          color: white;
          margin-top: 5px;
        }
      }
    }
  }
  .activity {
    width: 94%;
    margin: 0 auto;
    margin-top: 15px;
    border-radius: 12px;
    overflow: hidden;
    // img{
    //   width: 100%;
    //   height: 100%;
    // }
  }

  .ai-entry {
    width: 94%;
    margin: 0 auto;
    margin-top: 15px;
    border-radius: 12px;
    overflow: hidden;
    img {
      width: 100%;
    }
  }
</style>
