/*
 * @Author: yin_shi_1251
 * @FilePath: /pp_app/src/hooks/web/useWaitPlayShortVideos.ts
 * @Date: 2022-07-05 20:41:55
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-10-19 21:11:51
 * @Description:
 */
import { VideoType } from '/@/models/video'
import { ref, computed, unref, reactive, watch } from 'vue'
import type { LoadMoreResult } from 'vue-request/dist/types/useLoadMore'

export function usePlayShortVideos() {
  const config_ = ref<LoadMoreResult<any, VideoType[], VideoType[]>>()
  const activedId_ = ref<number>()
  function setConfig(config?: LoadMoreResult<any, VideoType[], VideoType[]>) {
    config_.value = config
  }

  function setActivedVideoId(id: number) {
    activedId_.value = id
  }

  function useShortVideosRead() {
    const videoList = computed(() => (config_.value ? unref(config_.value.dataList) : []))

    const activedIndex = ref(
      videoList.value.findIndex(({ videoId }) => videoId === activedId_.value)
    )
    const currentVideo = computed(() => videoList.value[activedIndex.value])

    const changeActivedIndex = (index: number) => {
      activedIndex.value = index
      if (index + 5 > videoList.value.length && config_.value?.noMore.value === false) {
        config_.value.loadMore()
      }
    }

    return {
      videoList,
      currentVideo,
      activedIndex,
      changeActivedIndex,
    }
  }

  return {
    setConfig,
    setActivedVideoId,
    useShortVideosRead,
  }
}
