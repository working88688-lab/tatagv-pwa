
<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-08 14:26:24
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/works/short/short.vue
-->
<template>
  <main class="short_works_view">
    <Tabs class="short_works_tabs" v-model:active="modelActive" shrink sticky swipeable animated :lazy-render="true"
      background="none">
      <Tab title="已通过" class="tabTitle">
        <PullRefreshList :config="config" :empty-is-full="true">
          <div :class="'vlist2'">
            <div class="video" v-for="video in config.dataList.value">
              <VerticalCell :video="video" :type="2" :short-videos="config.dataList.value" />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <Tab title="审核中" class="tabTitle">
        <PullRefreshList :config="reviewingConfig" :empty-is-full="true">
          <div :class="'vlist2'">
            <div class="video" v-for="video in reviewingConfig.dataList.value">
              <VerticalCell :video="video" :type="2" />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <Tab title="未通过" class="tabTitle">
        <PullRefreshList :config="reviewDeniedConfig" :empty-is-full="true">
          <div :class="'vlist2'">
            <div class="video" v-for="video in reviewDeniedConfig.dataList.value">
              <VerticalCell :video="video" :type="2" @action="click_action" />
            </div>
          </div>
        </PullRefreshList>
      </Tab>
      <div class="line"></div>
    </Tabs>
  </main>
</template>

<script lang="ts">
export default {
  name: 'Short',
}
</script>

<script lang="ts" setup>
import { PullRefreshList } from '/@/components/PullRefreshList';
import { Tab, Tabs, Toast } from 'vant'
import { computed, ref, watch } from 'vue';
import { useFetchUserVideos, reviewVideoListReq, deleteVideosReq } from '/@/apiFetchHooks/user'
import { appStore } from '/@/store/modules/app';
import { VerticalCell } from '/@/components/VideoCell';
import { VideoType } from '/@/models/video';

const click_action = () => { }

const props = defineProps<{
  editing: boolean,
  isAll: boolean,
  startAction: boolean,
}>()

const emits = defineEmits<{
  (event: 'displayEdit', display: boolean): void
  (event: 'displayDeleteDone'): void
}>()

const userId = computed(() => appStore.getUserInfoState.userId)
const modelActive = ref(0)
const { ...config } = useFetchUserVideos({
  userId: userId.value,
  pageSize: 30,
  videoMark: 2,
})
config.run()

const { ...reviewingConfig } = reviewVideoListReq({
  userId: userId.value,
  pageSize: 30,
  videoMark: 2,
  status: 1
})
reviewingConfig.run()

const { ...reviewDeniedConfig } = reviewVideoListReq({
  userId: userId.value,
  pageSize: 30,
  videoMark: 2,
  status: 3
})
reviewDeniedConfig.run()

watch(
  () => modelActive.value,
  (v) => {
    emits('displayEdit', (v == 2 && reviewDeniedConfig.dataList.value.length > 0))
  },
  {
    deep: true,
  }
)

watch(
  () => reviewDeniedConfig.refreshing,
  (v) => {
    if (v) {
      emits('displayDeleteDone')
    }
  },
  {
    deep: true,
  }
)


watch(
  () => props.editing,
  (v) => {
    reviewDeniedConfig.dataList.value = reviewDeniedConfig.dataList.value.map((item) => {
      item.editing = v
      return item
    })
  },
  {
    deep: true,
  }
)

watch(
  () => props.isAll,
  (v) => {
    reviewDeniedConfig.dataList.value = reviewDeniedConfig.dataList.value.map((item) => {
      item.selected = v
      return item
    })
  },
  {
    deep: true,
  }
)

watch(
  () => props.startAction,
  (v) => {
    if (v) {
      const items = reviewDeniedConfig.dataList.value.filter((item) => {
        return item.selected == true
      })
      console.log(items.length)
      if (items.length > 0) {
        delete_items(items)
      } else {
        Toast('请至少选中一个视频!')
        return
      }
    }
  },
  {
    deep: true,
  }
)
const delete_items = async (items: VideoType[]) => {
  Toast.loading({
    message: '删除中...',
    forbidClick: true,
  })

  const ids = items.map((item) => {
    return item.videoId
  })
  console.log(ids)
  const res = await deleteVideosReq({ videoId: ids })
  Toast.clear()
  emits('displayDeleteDone')
  Toast.success('删除成功')
  reviewDeniedConfig.refresh()
}

</script>

<style lang="less" scoped>
.short_works_view {
  width: 100%;

  .vlist2 {
    width: 372px;
    margin: 10px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 182px);
    grid-column-gap: 8px;
    grid-row-gap: 12px;
  }
}
</style>

<style lang="less">
.short_works_view {
  padding-top: 10px;

  .van-tabs {
    .van-tabs__wrap {
      .van-tabs__nav {
        margin-left: 3% !important;
        width: 300px !important;

        .van-tab {
          font-size: 16px !important;
          color: #A4A4B2 !important;
          margin-right: 20px !important;
        }

        .van-tab--active {
          color: #B93FFF !important;
          font-weight: medium !important;
        }

        .van-tabs__line {
          display: block !important;
          background-color: #B93FFF !important;
        }
      }
    }
  }
}
</style>


