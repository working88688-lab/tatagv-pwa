<!--
 * @Author: wangdazhuang
 * @Date: 2024-09-12 19:26:27
 * @LastEditTime: 2025-07-03 17:06:59
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @Description: 
 * @FilePath: /tianya_app/src/views/ads/coms/AppList.vue
-->
<script lang="ts">
  export default {
    name: 'DynamicApplicationIconAdsList',
  }
</script>

<script lang="ts" setup>
  import { computed } from 'vue'
  import AppAd from './AppAd.vue'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { adStore } from '/@/store/modules/ads'
  const props = defineProps<{
    stationId: number
  }>()

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.DYNAMIC_APPLICATION_ICON])

  const ads = computed(() => adsManager.value.getAdsByStationId(props.stationId))
</script>

<template>
  <section class="appppppp_box">
    <div class="appList">
      <AppAd v-for="(item, index) in ads" :key="index" :ad="item" />
    </div>
  </section>
</template>
<style lang="less" scoped>
  .appppppp_box {
    position: relative;
    margin: 0 14px;

    .appList {
      padding: 15px 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      place-items: center;
      grid-gap: 10px;
      margin: auto;
      box-sizing: border-box;
      .none {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        img {
          width: 40%;
          margin-bottom: 50px;
        }
      }
    }
    .list2 {
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 10px 40px;
    }
    span {
      display: block;
      text-align: left;
    }
    .rct {
      width: 345px;
      margin: 20px auto 0;
      font-size: 16px;
      font-weight: 500;
      color: #666;
      padding-bottom: 10px;
    }
    .rc_List {
      width: 345px;
      margin: 0 auto;
      .item {
        height: 75px;
        width: 345px;
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        .icon {
          width: 75px;
          height: 75px;
          border-radius: 10px;
          overflow: hidden;
          & > div {
            width: 100%;
            height: 100%;
          }
        }
        flex-shrink: 0;
        .r {
          margin-left: 6px;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          .name {
            font-size: 14px;
            letter-spacing: 0.44px;
            color: #666;
          }
          .num {
            font-size: 12px;
            letter-spacing: 0.38px;
            color: #787f8c;
            margin-top: 4px;
          }
          .desc {
            margin-top: 4px;
            font-size: 12px;
            letter-spacing: 0.38px;
            color: #666;
          }
        }
        .btn {
          width: 60px;
          height: 34px;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
</style>
