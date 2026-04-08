<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/shortVideoTag/index.vue
 * @Date: 2023-03-15 15:24:08
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-16 10:14:26
 * @Description: 
-->
<script lang="ts">
  export default {
    name: ShortVideoTagPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { useRoute } from 'vue-router'
  import { ShortVideoTagPageEnum } from '/@/enums/pageEnum'
  import Page from '/@/layouts/page'
  import { useFetchQueryShortVideosByTag } from '/@/apiFetchHooks/video/short'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { VerticalCell } from '/@/components/VideoCell'
  import { onMounted } from 'vue'
  const props = defineProps<{
    tag: string
  }>()

  const route = useRoute()
  const { fetchParams, ...config } = useFetchQueryShortVideosByTag({
    choiceSort: 1,
    tagTitle: props.tag,
  })

  function reloadddd(sort: 1 | 2) {
    if (fetchParams.choiceSort === sort) return

    fetchParams.choiceSort = sort
    config.refresh()
  }

  onMounted(() => {
    config.run()
  })
</script>

<template>
  <Page class="svstp" :loading="false" :navBar="{ title: tag }">
    <section class="ass">
      <button :ac="fetchParams.choiceSort === 1" @click="reloadddd(1)">最新</button>
      <button :ac="fetchParams.choiceSort === 2" @click="reloadddd(2)">最热</button>
    </section>
    <main>
      <PullRefreshList :config="config">
        <div class="list">
          <div class="video" v-for="video in config.dataList.value">
            <VerticalCell :video="video" :shortVideos="config.dataList.value" :type="2" />
          </div>
        </div>
      </PullRefreshList>
    </main>
  </Page>
</template>

<style lang="less" scoped>
  .ass {
    margin: 0 14px;
    padding: 15px 0;
    text-align: left;

    button {
      display: inline-block;
      border: solid 1px #808080;
      font-size: 12px;
      color: #808080;
      letter-spacing: 0;
      outline: none;
      background: none;
      margin-right: 12px;
      padding: 3px 10px;

      &[ac='true'] {
        background: #b93fff;
        color: #ffffff;
        border-color: #b93fff;
      }
    }
  }
  main {
    overflow: hidden;
  }

  .list {
    width: 372px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }
</style>
<style lang="less">
  .svstp .van-nav-bar--fixed {
    background-image: linear-gradient(270deg, #ad54ae 0%, #5265b0 100%);
    box-shadow: none !important;
    .van-nav-bar__title,
    .van-icon {
      color: #ffffff !important;
    }
  }
</style>
