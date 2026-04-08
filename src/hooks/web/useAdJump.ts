/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong/src/hooks/web/useAdJump.ts
 * @Date: 2021-10-14 16:28:45
 * @LastEditors: wdz
 * @LastEditTime: 2025-11-05 15:22:51
 * @Description:
 */
import {
  ActivityIframePageEnum,
  CommunityPageEnum,
  HotGamesWithSearchListPageEnum,
  PlayPageEnum,
  ShareAndSpreadPageEnum,
  UserWalletPageEnum,
  VipCenterPageEnum,
} from '/@/enums/pageEnum'
import type { AdvertisementInfo } from '/@/models/ads'

import { appStore } from '/@/store/modules/app'

import { adStore } from '/@/store/modules/ads'

import { dataReporter } from '../../modules/dataReport'
import { useFetchAdReport } from '/@/apiFetchHooks/ads'
import router from '/@/router'

const protocolStart = 'qd://qd/'

export enum JumpProtocol {
  /** 视频: /video?videoId=xxx  播放页, /video?contentId=xxx  内容号中心*/
  video = 'video',
  /** 活动 */
  activity = 'activity',
  /** 会员中心 */
  rech = 'rech',
  /** 钱包 */
  wall = 'wall',
  /** 分享邀请 */
  share = 'share',
  /** 加群开车 */
  group = 'group',
  /**  社区 */
  circle = 'circle',
  /** 游戏 */
  game = 'game',
  /** 客服 */
  service = 'service',
}

export function useCheckUrlIsInnerLink(link: string) {
  return link.startsWith(protocolStart)
}

// 新增
export function useOutJump(url: string) {
  window.open(url, '_blank')
}

// 新增
export function useUnknownJump(url: string) {
  if (useCheckUrlIsInnerLink(url)) {
    useInnerJump(url)
  } else {
    useOutJump(url)
  }
}

export function useInnerJump(link: string) {
  const adJumpAddress = link.slice(protocolStart.length)

  if (adJumpAddress.startsWith(JumpProtocol.video)) {
    /** 视频: video?videoId=xxx  播放页*/
    const [path, id] = adJumpAddress.split('=')
    const name = PlayPageEnum.name
    const params = {
      id,
    }
    router.push({
      name,
      params,
    })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.game)) {
    /** 游戏 */
    router.push({
      path: HotGamesWithSearchListPageEnum.path,
    })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.activity)) {
    /** 活动 */
    const [_, url] = adJumpAddress.split('=')
    const query = `?token=${appStore.getTokenState}&h5=${window.origin}`
    adStore.commitActivityUrl(`${url}${query}`)
    router.push({ path: ActivityIframePageEnum.path })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.rech)) {
    /** 会员中心 */
    router.push({ name: VipCenterPageEnum.name })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.wall)) {
    /** 钱包 */
    router.push({ name: UserWalletPageEnum.name })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.share)) {
    /** 分享邀请 */
    router.push({ name: ShareAndSpreadPageEnum.name })
    return
  }
  if (adJumpAddress.startsWith(JumpProtocol.circle)) {
    /** 圈子 */
    router.push({ name: CommunityPageEnum.name })
    return
  }

  if (adJumpAddress.startsWith(JumpProtocol.service)) {
    /** 跳转客服 */
    ///如何跳转客服页面 ？？

    const url = appStore.getcustomerUrl
    if (url) {
      // @ts-ignore
      window.location = url
    }
    return
  }
}

export const useAdJump = (ad: AdvertisementInfo) => {
  // 上报
  useFetchAdReport(`${ad.id}`)
  dataReporter.adEvent({
    ad: ad,
    event: 'ad_click',
  })
  const isInnerJump = useCheckUrlIsInnerLink(ad.link)

  if (!isInnerJump) {
    useOutJump(ad.link)
    return
  }

  useInnerJump(ad.link)
}
