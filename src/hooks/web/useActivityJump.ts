/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/hooks/web/useActivityJump.ts
 * @Date: 2021-11-19 20:40:46
 * @LastEditors: zi_qi
 * @LastEditTime: 2021-12-28 19:26:07
 * @Description:
 */
import { ActivityIframePageEnum } from '/@/enums/pageEnum'
import type { ActiveType } from '/@/models/active'
import router from '/@/router'
import { adStore } from '/@/store/modules/ads'
import { appStore } from '/@/store/modules/app'

export const useActivityJump = (a: ActiveType) => {
  if (a.jumpType === 2) {
    window.open(`${a.actUrl}`, '_blank')
    return
  }
  if (a.jumpType === 1) {
    router.push({ path: ActivityIframePageEnum.path })
    const url = a.actUrl.split('=')[1]
    const query = `?token=${appStore.getTokenState}&h5=${window.origin}`
    console.log(url, query)
    adStore.commitActivityUrl(`${url}${query}`)
  }
}
