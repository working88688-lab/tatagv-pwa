/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/router/guard/index.ts
 * @Date: 2021-04-02 17:59:19
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-04-19 16:49:49
 * @Description:
 */
import router from '/@/router'
import type { Router } from 'vue-router'
import axios from 'axios'
import { Dialog } from 'vant'

function checkVersion(r: Router) {
  const url = `//${window.location.host}/version.json?t=${Date.now()}`
  r.beforeEach(() => {
    axios.get(url).then((res) => {
      if (res.status === 200) {
        const version = res.data.version
        const locVersion = localStorage.getItem('version')
        localStorage.setItem('version', version)
        if (version && locVersion && version !== locVersion) {
          Dialog.alert({
            title: '检测到新版本',
            message: '点击确认进行更新',
          }).then(() => {
            window.location.reload()
          })
          return
        }
      }
    })
  })
}
checkVersion(router)

// import { createProgressGuard } from './progressGuard'
// import { createPermissionGuard } from './permissionGuard'
// import { createPageLoadingGuard } from './pageLoadingGuard'
// import { createMessageGuard } from './messageGuard'
// import { createScrollGuard } from './scrollGuard'
// import { createHttpGuard } from './httpGuard'
// import { createPageGuard } from './pageGuard'
// import { createStateGuard } from './stateGuard'

// createPageGuard(router)
// createPageLoadingGuard(router)
// createHttpGuard(router)
// createScrollGuard(router)
// createMessageGuard(router)
// createProgressGuard(router)
// createPermissionGuard(router)
// createStateGuard(router)
/**
 * 挂载顺序
 * page before
 * page after
 * page Loading before
 * page Loading after
 * http before
 * scroll after
 * message before
 * progress before
 * progress after
 * permission before
 * state after
 */

/**
 * 函数执行顺序
 * page before
 * page Loading before
 * http before
 * message before
 * progress before
 * permission before
 *
 *
 * page after
 * page Loading after
 * scroll after
 * progress after
 * state after
 */
