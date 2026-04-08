/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/httpGuard.ts
 * @Date: 2021-04-02 17:59:19
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-04 16:04:22
 * @Description:
 */
import type { Router } from 'vue-router'
import { AxiosCanceler } from '/@/utils/http/axios/axiosCancel'
import projectSetting from '/@/settings/projectSetting'

/**
 * The interface used to close the current page to complete the request when the route is switched
 * @param router
 */
export function createHttpGuard(router: Router) {
  const { removeAllHttpPending } = projectSetting
  let axiosCanceler: Nullable<AxiosCanceler>
  if (removeAllHttpPending) {
    axiosCanceler = new AxiosCanceler()
  }
  router.beforeEach(async () => {
    console.error('http before')
    // Switching the route will delete the previous request
    axiosCanceler?.removeAllPending()
    return true
  })
}
