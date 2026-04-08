/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/router/guard/messageGuard.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-07 21:34:34
 * @Description:
 */
import type { Router } from 'vue-router'
import { Dialog, Notify, Toast } from 'vant'
import projectSetting from '/@/settings/projectSetting'
import { warn } from '/@/utils/log'

/**
 * Used to close the message instance when the route is switched
 * @param router
 */
export function createMessageGuard(router: Router) {
  const { closeMessageOnSwitch } = projectSetting

  router.beforeEach(async () => {
    console.error('message before')

    try {
      if (closeMessageOnSwitch) {
        // Modal.destroyAll()
        // notification.destroy()
        Dialog.close()
        Notify.clear()
        Toast.clear()
      }
    } catch (error) {
      warn('message guard error:' + error)
    }
    return true
  })
}
