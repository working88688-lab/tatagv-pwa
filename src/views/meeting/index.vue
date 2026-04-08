<!--
 * @Author: lichunfeng
 * @Date: 2021-12-09 19:30:09 
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-27 15:35:52
 * @Description: 
-->
<template>
  <Page :loading="loading && !userData">
    <div v-if="userData" class="userPage">
      <button class="back" @click="back"><Icon name="arrow-left" color="#fff" /></button>
      <section>
        <UserCovers :covers="coverImgs" />
        <div class="userInfo">
          <div class="name">
            {{ userData.nickName }}
          </div>
          <button class="gz" @click="setAttention(userData)">
            <img v-if="userData.isAttention" src="/@/assets/community/ic_like_active.png" />
            <img v-else src="/@/assets/community/ic_like.png" />
            <span>{{ userData.bu || 0 }}</span>
          </button>
        </div>
        <Hint>
          <span>预约成功后，我们将在30分钟内安排人员为您服务，请注意查看消息哦～</span>
        </Hint>
        <LfMsg :userData="userData" />
      </section>
      <footer>
        <div class="price"
          >价格：
          <span>{{ userData?.isUnlock ? '已购买' : `${userData?.unlockGold}钻石` }}</span>
        </div>
        <button
          :class="{ buyed: userData?.isUnlock }"
          :disabled="userData?.isUnlock"
          @click="buyNow"
          >{{ userData?.isUnlock ? '撩妹成功' : '立即撩Ta' }}</button
        >
      </footer>
    </div>
  </Page>
  <Popup v-model:show="popShow" teleport="body" round>
    <MeetHer :meetUserId="id" @close="popShow = false" @success="paySuccess" />
  </Popup>
</template>

<script lang="ts">
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import { GirlInfoPageEnum } from '/@/enums/pageEnum'
  import { getLfInfo, addLfFan, cancelLfFan } from '/@/apiFetchHooks/callGirl'

  export default {
    name: GirlInfoPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Icon, Popup, Toast } from 'vant'
  import Page from '/@/layouts/page'
  import UserCovers from './coms/userCovers.vue'
  import Hint from './coms/hint.vue'
  import LfMsg from './coms/lfMsg.vue'
  import MeetHer from './coms/MeetHer.vue'

  const props = defineProps<{
    id: number
  }>()

  appStore.fetchUserAssetsInfo()

  const userInfo = computed(() => appStore.getUserInfoState)
  const popShow = ref(false)
  const userAssets = computed(() => appStore.getUserAssets)
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const router = useRouter()

  const { data: userData, loading, run } = getLfInfo(props.id)

  const coverImgs = computed(() => {
    if (userData.value) {
      if (userData.value.certVideo?.url) {
        userData.value.bgImgs.push(userData.value.certVideo)
        return userData.value.bgImgs
      }
      return userData.value.bgImgs || []
    }
    return []
  })

  const buyNow = () => {
    // @ts-ignore
    if (userAssets.value.gold < userData.value.unlockGold) {
      appStore.commitChangeIsViewGoldCoinTip(true)
      return
    }
    popShow.value = true
  }

  const paySuccess = async () => {
    popShow.value = false
    Toast.success(`解锁成功`)
    // @ts-ignore
    userData.value.isUnlock = true
    appStore.fetchUserAssetsInfo()
  }

  const back = () => {
    router.back()
  }

  const setAttention = async (item: any) => {
    const action = item.isAttention ? cancelLfFan : addLfFan
    const res = await action({ meetUserId: item.meetUserId })
    run()
  }

  onMounted(() => {})
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  img {
    display: block;
  }
  .userPage {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    padding-bottom: 50px;
    button {
      background: none;
      border: none;
      outline: none;
    }
    .back {
      padding: 20px;
      position: absolute;
      left: 0;
      top: 0;
      z-index: 99;
    }

    section {
      width: 100%;
      flex: 1;
      overflow: auto;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      .userInfo {
        width: 100%;
        padding: 15px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .name {
          flex: 1;
          font-weight: bold;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          text-align: left;
          font-family: PingFangSC-Medium;
          font-size: 18px;
          color: #333333;
          letter-spacing: 0;
        }
        .gz {
          font-family: PingFangSC-Medium;
          font-size: 12px;
          color: #858585;
          letter-spacing: 0;
          display: flex;
          align-items: center;
          img {
            width: 22px;
          }
        }
      }
    }

    footer {
      width: 100%;
      height: 57px;
      padding: 0 18px;
      background: #fff;
      position: fixed;
      bottom: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .price {
        font-family: FZLTZHUNHK--GBK1-0;
        font-size: 14px;
        color: #000000;
        letter-spacing: 0.44px;
        span {
          font-family: PingFangSC-Medium;
          font-size: 16px;
          color: #f5008d;
          letter-spacing: 0;
        }
      }
      button {
        width: 100px;
        height: 42px;

        border-radius: 21px;
        font-family: PingFangSC-Semibold;
        font-size: 16px;
        color: #fff;
        letter-spacing: 0;
        background: #f5008d;
        border: none;
      }
      .buyed {
        color: #959595;
        background: #e6e6e6;
      }
    }
  }
</style>
