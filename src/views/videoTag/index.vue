<!--
 * @Author: zi_qi
 * @Date: 2023-02-20 17:36:13
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-20 17:39:25
 * @Description: 
-->
<script lang="ts">
  export default {
    name: StationMorePageEnum.name,
  }
</script>
<script setup lang="ts">
  import { StationMorePageEnum } from '/@/enums/homePageEnum'
  import Page from '/@/layouts/page'
  import { HeaderTab } from '/@/components/HeaderTab'
  import { useRoute } from 'vue-router'
  import { computed, onMounted, ref, watch } from 'vue'

  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VideoCell } from '/@/components/VideoCell'
  import { useFetchVideoByTag } from '/@/apiFetchHooks/video'

  const route = useRoute()
  const tagTitle = computed(() => (route.params.t ? route.params.t.toString() : ''))

  const { ...config } = useFetchVideoByTag(tagTitle.value)

  onMounted(() => {
    config.run()
  })
</script>
<template>
  <Page :loading="false">
    <HeaderTab :title="tagTitle" />
    <PullRefreshList :config="config">
      <div class="hlist">
        <div class="video" v-for="video in config.dataList.value">
          <VideoCell :video="video" :type="4" />
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .hlist {
    width: 345px;
    margin: 10px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 168px);
    grid-column-gap: 9px;
    grid-row-gap: 15px;
  }
</style>
