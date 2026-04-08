<!--
 * @Author: zi_qi
 * @Date: 2022-06-29 10:10:13
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-08 14:01:32
 * @Description: 
-->
<script lang="ts">
  import { ChartsPageEnum } from '/@/enums/pageEnum'
  export default {
    name: ChartsPageEnum.name,
  }
</script>
<script setup lang="ts">
  import Page from '/@/layouts/page'
  import { Sticky, Icon } from 'vant'
  import { useRoute, useRouter } from 'vue-router'
  import { computed, onMounted } from 'vue'
  import { useStationMore } from '/@/apiFetchHooks/home'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VideoCell, VerticalCell, LongVideoCell } from '/@/components/VideoCell'

  const route = useRoute()
  const stationId = computed(() => Number(route.params.id))
  const type = computed(() => Number(route.query.s))
  const stationName = computed(() => route.query.t)
  const { ...config } = useStationMore(stationId.value)
  const router = useRouter()
  function handleBack() {
    router.back()
  }
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="box">
        <div class="back" @click="handleBack">
          <Icon name="arrow-left" color="#fff" size="24" />
        </div>
        <div class="ttt">-{{ stationName }}-</div>
      </div>
    </Sticky>
    <PullRefreshList :config="config">
      <div class="list">
        <div class="video" v-for="(video, i) in config.dataList.value" :key="video.videoId">
          <LongVideoCell :video="video" :sort="i + 1" />
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .box {
    height: 129px;
    width: 400px;
    background: url('/@/assets/sys/ic_charts_bg.png') no-repeat;
    background-size: 100% 100%;
    position: relative;
    display: flex;
    justify-content: center;

    .ttt {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
      position: absolute;
      bottom: 20px;
    }

    .back {
      width: 10px;
      height: 20px;
      position: absolute;
      left: 12px;
      top: 15px;
    }
  }

  .vvv {
    background-image: none;
  }

  .list {
    width: 372px;
    margin: 15px auto 0;
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 8px;
  }
</style>
