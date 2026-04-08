/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zhiyin_app/src/hooks/web/useShortVideosCacheAndRead.ts
 * @Date: 2022-01-07 17:29:43
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-12-29 15:30:49
 * @Description:
 */
import type { VideoType } from '/@/models/video'

import { createLocalStorage } from '/@/utils/cache'
import { ref, computed, reactive } from 'vue'
const LS = createLocalStorage()

const SHORT_VIDEOS_CACHE = 'SHORT__VIDEOS__CACHE__'
const SHORT_ACTIVED_ID_CACHE = 'SHORT__ACTIVED__ID__CACHE__'
export function useShortVideosCache(videoList: VideoType[]) {
  LS.set(SHORT_VIDEOS_CACHE, videoList)
}

export function useShortVideoActiveIdCache(activedId: number) {
  LS.set(SHORT_ACTIVED_ID_CACHE, activedId)
}

export function useShortVideosRead() {
  const videoList = reactive<VideoType[]>(LS.get(SHORT_VIDEOS_CACHE, []))
  const activedId = ref(LS.get(SHORT_ACTIVED_ID_CACHE, 0) as number)

  const activedIndex = ref(videoList.findIndex(({ videoId }) => videoId === activedId.value))

  const updateVideoList = (videoId: number, payload: Partial<VideoType>) => {
    const targetIndex = videoList.findIndex((item) => item.videoId === videoId)
    if (targetIndex === -1) return
    const target = videoList[targetIndex]
    videoList.splice(targetIndex, 1, Object.assign({}, target, payload))
    useShortVideosCache(videoList)
    useShortVideoActiveIdCache(target.videoId)
  }

  const changeActivedIndex = (index: number) => {
    activedIndex.value = index
  }
  const currentVideo = computed(() => videoList[activedIndex.value])

  const reCache = () => {
    // useShortVideosCache({ videoList, activedId: videoList[activedIndex.value].videoId })
    useShortVideosCache(videoList)
    useShortVideoActiveIdCache(videoList[activedIndex.value].videoId)
  }

  return {
    videoList,
    updateVideoList,
    activedId,
    currentVideo,
    activedIndex,
    changeActivedIndex,
    reCache,
  }
}
