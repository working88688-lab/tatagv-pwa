/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/progressGuard.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-03 17:42:04
 * @Description:
 */
import type { Router } from 'vue-router'

import { useTransitionSetting } from '/@/hooks/setting/useTransitionSetting'

import nProgress from 'nprogress'

import { unref } from 'vue'

const { getOpenNProgress } = useTransitionSetting()

export function createProgressGuard(router: Router) {
  router.beforeEach(async (to) => {
    console.error('progress before')

    if (to.meta.loaded) return true
    unref(getOpenNProgress) && nProgress.start()
    return true
  })

  router.afterEach(async () => {
    console.error('progress after')

    // if (to.meta.loaded) return true;
    unref(getOpenNProgress) && nProgress.done()
    return true
  })
}
