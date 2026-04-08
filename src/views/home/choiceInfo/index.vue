<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 11:33:24
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 14:00:14
 * @Description: 
-->
<script lang="ts">
  export default {
    name: ChoiceInfoPageEnum.name,
  }
</script>
<script setup lang="ts">
  import { computed, onMounted, ref } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useFetchChoiceVideos } from '/@/apiFetchHooks/home'
  import { ChoiceInfoPageEnum } from '/@/enums/homePageEnum'
  import Page from '/@/layouts/page'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { Sticky, Icon } from 'vant'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VideoCell } from '/@/components/VideoCell'
  import { homePageStore } from '/@/store/modules/home'
  const route = useRoute()

  const choiceId = computed(() => Number(route.params.id))

  const choice = computed(() => homePageStore.getChoiceInfo)
  const sortType = ref(1)
  const { fetchParams, ...config } = useFetchChoiceVideos({
    sortType: sortType.value,
    choiceId: choiceId.value,
  })
  const router = useRouter()
  function handleback() {
    router.back()
  }

  function handleChange(s: number) {
    if (s === fetchParams.sortType) return
    fetchParams.sortType = s
    sortType.value = s
    config.refresh()
  }
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="ttt">
        <div class="cover">
          <NoCacheImg :src="choice.coverImg" width="480" />
        </div>
        <div class="t">
          <Icon name="arrow-left" @click="handleback" color="#fff" size="24" />
          <span>{{ choice.choiceTitle }}</span>
        </div>
        <div class="num">「共收录{{ choice.videoNum }}条视频」</div>
      </div>
      <div class="sort">
        <div class="btn" @click="handleChange(1)" :class="{ active: sortType === 1 }">最新</div>
        <div class="btn" @click="handleChange(2)" :class="{ active: sortType === 2 }">最热</div>
      </div>
    </Sticky>
    <PullRefreshList :config="config">
      <div class="list">
        <div class="video" v-for="video in config.dataList.value">
          <VideoCell :video="video" />
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }
  .sort {
    display: flex;
    margin-left: 14px;
    padding-top: 15px;
    padding-bottom: 15px;
    background-color: #14151d;
    .btn {
      width: 48px;
      height: 21px;
      line-height: 21px;
      border: 1px solid #808080;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #808080;
      letter-spacing: 0;
      margin-right: 12px;
    }
    .active {
      background: #b93fff;
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #ffffff;
      letter-spacing: 0;
      border: 1px solid #b93fff;
    }
  }
  .ttt {
    width: 400px;
    height: 130px;
    position: relative;
    .cover {
      width: 400px;
      height: 130px;
      position: relative;
      & > div {
        width: 100%;
        height: 100%;
      }
      &::after {
        content: '';
        width: 100%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        background: rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
      }
    }
    .t {
      position: absolute;
      top: 45px;
      left: 14px;
      display: flex;
      align-items: center;
      span {
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #ffffff;
        letter-spacing: 0;
        margin-left: 40px;
      }
    }
    .num {
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #fee041;
      letter-spacing: 0;
      height: 39px;
      width: 400px;
      text-align: center;
      position: absolute;
      left: 0;
      bottom: 0;
      background-image: linear-gradient(180deg, rgba(0, 0, 0, 0) 13%, #0f0f0f 100%);
    }
  }
</style>
