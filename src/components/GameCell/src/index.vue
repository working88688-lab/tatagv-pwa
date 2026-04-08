<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-27 21:03:30
 * @Description: 
-->
<template>
  <div class="gameItem" @click="showDetails">
    <div class="media">
      <Image class="cover" :src="data.coverPicture" />
      <div class="types">
        <div v-if="data.hostType == 0 || data.hostType == 2" class="item">PC</div>
        <div v-if="data.hostType == 0 || data.hostType == 1" class="item">安卓</div>
      </div>
      <div class="sum">{{ data.buyNum }}人已购买</div>
    </div>
    <div class="foot">
      <span class="name">{{ data.gameName }}</span>
    </div>
  </div>
</template>

<script lang="ts">
  import { HotGameType } from '/@/models/hotGames'
  import { GameInfoPageEnum } from '/@/enums/pageEnum'
  export default {
    name: 'GameCell',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Toast, Icon, Popup } from 'vant'
  import { Image } from '/@/components/Image'
  // import Image from '/@/components/Pic/index.vue'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'
  import Moment from 'moment'
  Moment.locale('zh-cn')

  const props = defineProps<{
    data: HotGameType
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

  const showDetails = (item: any) => {
    router.push(`${GameInfoPageEnum.jump}${props.data.gameId}`)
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
    display: inline-block;
  }

  button {
    background: none;
    border: none;
    outline: none;
  }

  .gameItem {
    // padding: 10px 0 0px 0;
    color: #333;
    .media {
      width: 350px;
      height: 195.6px;
      border-radius: 8px;
      overflow: hidden;
      position: relative;
      .cover {
        width: 100%;
        height: 100%;
        flex-shrink: 0;
      }
      .types,
      .sum {
        position: absolute;
      }
      .types {
        top: 6px;
        left: 10px;
        display: flex;
        align-items: center;
        .item {
          padding: 1px 7px;
          background: rgba(0, 0, 0, 0.52);
          border-radius: 3px;
          font-family: FZLTZHUNHK--GBK1-0;
          font-size: 11px;
          color: #ffffff;
          letter-spacing: 0;
          margin-right: 6px;
        }
      }
      .sum {
        width: 100%;
        padding-left: 8px;
        bottom: 0;
        height: 27px;
        font-family: PingFangSC-Regular;
        font-size: 11px;
        color: #ffffff;
        background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.64) 100%);
        display: flex;
        align-items: center;
      }
    }

    .foot {
      font-size: 13px;
      color: #333333;
      letter-spacing: 0.41px;
      text-align: left;
      margin-top: 5px;
    }
  }
</style>
