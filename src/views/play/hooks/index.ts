/*
 * @Author: yin_shi_1251
 * @FilePath: /pp_app/src/views/play/hooks/index.ts
 * @Date: 2021-10-10 17:37:15
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-10-19 11:40:39
 * @Description:
 */
import { useRouter } from 'vue-router'
// import type { VideoDetailType } from '/@/models/video/play'
import { UserWalletPageEnum, VipCenterPageEnum } from '/@/enums/pageEnum'

import { computed } from 'vue'
import { appStore } from '/@/store/modules/app'
import { VideoDetailType } from '/@/models/video/play'

export const useGetVideo = (
  video: Pick<VideoDetailType, 'videoType' | 'reasonType' | 'price' | 'videoId'>,
  cb: () => void
) => {
  const router = useRouter()

  const assets = computed(() => appStore.getUserAssets)

  const jumpToShopping = () => {
    if (video.videoType === 2) {
      router.push({
        path: UserWalletPageEnum.path,
      })
      return
    }
    router.push({
      path: VipCenterPageEnum.jump,
      query: {
        t: video.reasonType === 5 ? 1 : 0,
      },
    })
  }

  const buyAction = () => {
    if (assets.value.gold > video.price) {
      appStore
        .fetchTranBuyVideo({
          videoId: video.videoId,
        })
        .then(() => {
          cb()
        })
      return
    } else {
      jumpToShopping()
    }
  }

  return buyAction
}
