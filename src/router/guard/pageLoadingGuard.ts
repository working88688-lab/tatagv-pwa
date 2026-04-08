/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/pageLoadingGuard.ts
 * @Date: 2021-04-02 17:59:19
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-15 22:48:50
 * @Description:
 */
import type { Router } from 'vue-router'
import { appStore } from '/@/store/modules/app'
import { useTransitionSetting } from '/@/hooks/setting/useTransitionSetting'
import { unref } from 'vue'

const { getOpenPageLoading } = useTransitionSetting()
export function createPageLoadingGuard(router: Router) {
  router.beforeEach(async (to) => {
    console.error('page Loading before')

    if (!appStore.getTokenState) {
      return true
    }
    if (to.meta.loaded) {
      return true
    }

    if (unref(getOpenPageLoading)) {
      appStore.setPageLoadingAction(true)
      return true
    }

    return true
  })
  router.afterEach(async () => {
    console.error('page Loading after')

    if (unref(getOpenPageLoading)) {
      setTimeout(() => {
        appStore.commitPageLoadingState(false)
      }, 220)
    }
    return true
  })
}
