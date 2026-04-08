<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 15:03:39
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-07-11 20:34:04
 * @Description: 
-->

<script lang="ts">
  import { WonderfulPageEnum, SearchPageEnum } from '/@/enums/pageEnum'
  import { ref, watch } from 'vue'
  import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps'
  import { shortVideoStore } from '/@/store/modules/shortVideo'
  import { VideoType } from '/@/models/video'

  export default {
    name: WonderfulPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import Page from '/@/layouts/page'
  import { Tab, Tabs } from 'vant'
  import Recommend from './Coms/Recommend.vue'
  import Follow from './Coms/Follow.vue'
  import Portray from './Coms/Portray.vue'
  import { useRouter } from 'vue-router'

  const { modelActive, checkIsRender } = useVanTabsProps(2)

  const recommendIdPrefix = `wonderful-recommend-`
  const fllowIdPrefix = `wonderful-fllow-`

  shortVideoStore.updateTeleportToElementIdPrefix(recommendIdPrefix)

  watch(
    () => modelActive.value,
    (v) => {
      shortVideoStore.updateNeedPause(true)
      if (v === 1) {
        shortVideoStore.updateTeleportToElementIdPrefix(fllowIdPrefix)
        return
      }
      if (v === 2) {
        shortVideoStore.updateTeleportToElementIdPrefix(recommendIdPrefix)
      }
    }
  )

  function handleCheck(v: number) {
    modelActive.value = v
  }
  const router = useRouter()
  function handleSearch() {
    router.push({
      path: SearchPageEnum.jump,
    })
  }
  const show = ref(false)
  const videoInfo = ref()
  function viewPopup(v: { name: 'gold' | 'vip'; video: VideoType }) {
    console.log(v)
    show.value = true
    videoInfo.value = v
  }
</script>

<template>
  <Page :loading="false" class="wonderfulpage">
    <!-- <Tabs
      animated
      sticky
      lazyRender
      :offsetTop="0"
      :swipeable="false"
      v-model:active="modelActive"
      class="wonderful"
    >
      <Tab title="基图">
        <Portray v-if="checkIsRender(0)" />
      </Tab>
      <Tab title="关注">
        <Follow :idPrefix="fllowIdPrefix" v-if="checkIsRender(1)" />
      </Tab>
      <Tab title="推荐">
        <Recommend :idPrefix="recommendIdPrefix" v-if="checkIsRender(2)" />
      </Tab>
    </Tabs> -->
    <div class="tabs">
      <img src="/@/assets/wonderful/icon_search.png" @click="handleSearch" alt="" />
      <div class="tab_tt">
        <div class="tab" :class="{ active: modelActive === 0 }" @click="handleCheck(0)">基图</div>
        <div class="tab" :class="{ active: modelActive === 1 }" @click="handleCheck(1)">关注</div>
        <div class="tab" :class="{ active: modelActive === 2 }" @click="handleCheck(2)">推荐</div>
      </div>
    </div>
    <div class="show" v-if="modelActive === 0">
      <Portray />
    </div>
    <div class="show" v-if="modelActive === 1">
      <Follow :idPrefix="fllowIdPrefix" />
    </div>
    <div class="show" v-if="modelActive === 2">
      <Recommend :idPrefix="recommendIdPrefix" @viewPopup="viewPopup" />
    </div>
  </Page>
</template>

<style lang="less" scoped>
  .wonderfulpage {
    position: relative;
    .tabs {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 50px;
      display: flex;
      align-items: center;
      z-index: 999;
      // background: #14151d;
      img {
        width: 20px;
        height: 20px;
        margin-left: 20px;
      }
      .tab_tt {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #ffffff;
        width: 50%;
        margin-left: 15%;
        font-weight: 600;
        .tab {
          color: rgba(255, 255, 255, 0.7);
          font-size: 18px;
        }
        .active {
          color: #ffffff;
          font-size: 18px;
          position: relative;
          &::after {
            position: absolute;
            content: '';
            width: 20px;
            height: 3px;
            left: 50%;
            bottom: -5px;
            background: #ffffff;
            transform: translate(-50%, 0);
            border-radius: 2px;
          }
        }
      }
    }
  }
  .commNum {
    height: 58px;
    background: #f0f1f6;
    border-radius: 18px 18px 0 0;
    line-height: 58px;
    font-size: 20px;
    color: #333;
    padding-left: 20px;
  }

  .empty {
    width: 20vw;
    text-align: center;
  }

  .search {
    display: inline-block;
    width: 20px;
    height: 100%;
    margin: 0 12px 0 0;
    background: url('/@/assets/wonderful/icon_search.png') no-repeat center center / 20px 21px;
  }
</style>

<style lang="less">
  .wonderful {
    & > div > .van-sticky {
      position: fixed;
      z-index: 99999;
      left: 0;
      top: 0;
      right: 0;

      .van-tabs__nav {
        background: none;
        background-image: linear-gradient(180deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0) 80%);
      }

      .van-tab {
        color: rgba(255, 255, 255, 0.7);
        font-size: 18px;
        letter-spacing: 1.8px;
      }

      .van-tab.van-tab--active {
        color: #ffffff;
        font-size: 18px;
        letter-spacing: 1px;
      }
      .van-tabs__line {
        width: 26px;
        height: 3px;
        bottom: 4vw;
        border-radius: 2px;
        background: #ffffff;
      }
    }
  }
</style>
