<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-06-13 10:23:09
 * @Description: 
-->
<template>
  <div v-for="ad in ads" class="commentAd" @click.stop="handleJump(ad)">
    <lazy-component class="avatar">
      <Image :src="ad.adInformation.adImagePath" :isAvatar="true" />
    </lazy-component>
    <div class="container">
      <div class="mainComment">
        <div class="box">
          <div class="user">
            <div class="nickName">
              <span class="name">{{ ad.name }}</span>
              <img :src="useVipIcon(5)" class="vip" />
            </div>
          </div>
          <div class="text" style="text-align: left">
            {{ ad.adDescription || '' }}
          </div>
          <div class="bottom" style="text-align: left">
            <span class="time">{{ ad.createdAt ? beforeTime(ad.createdAt || '') : '' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'AdComment',
  }
</script>

<script lang="ts" setup>
  import { computed } from 'vue'
  import Image from '/@/components/Pic/index.vue'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useVipIcon } from '/@/hooks/community/useHooks'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import { AdvertisementInfo } from '/@/models/ads'
  import { adStore } from '/@/store/modules/ads'
  import { beforeTime } from '/@/utils/time'

  const adsManagers = computed(() => adStore.getAdsManagers[AdPlaceEnum.TEXT] ?? [])
  const ads = computed(() => adsManagers.value.getAdsByWeightRandom(3))

  function handleJump(ad: AdvertisementInfo) {
    useAdJump(ad)
  }
</script>

<style lang="less" scoped>
  .commentAd {
    width: 100%;
    display: flex;
    margin-top: 10px;
    * {
      box-sizing: border-box;
    }
    .avatar {
      width: 40px;
      height: 40px;
      margin-right: 10px;
      border-radius: 50%;
      overflow: hidden;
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
          height: 63px;
          flex: 1;
          font-size: 12px;
          color: #000;
          margin-right: 10px;
          .user {
            text-align: left;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .nickName {
              display: flex;
              align-items: center;
              font-size: 12px;
              margin-bottom: 2px;
              font-weight: bold;
              span {
                margin-right: 5px;
                color: #fff;
              }
              .vip {
                width: 30px;
              }
              .top {
                width: 14px;
                margin-right: 5px;
              }
            }
          }
          .text {
            color: #f46b11;
          }
          .bottom {
            display: flex;
            align-items: center;
            margin-top: 5px;
            color: #666;
          }
        }
      }
    }
  }
</style>
