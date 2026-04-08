/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/router/guard/stateGuard.ts
 * @Date: 2021-04-02 17:59:19
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-09-16 14:25:21
 * @Description:
 */
import type { Router } from 'vue-router'
import { appStore } from '/@/store/modules/app'
import {
  MinePageEnum,
  LoginPageEnum,
  UserWalletPageEnum,
  VipCenterPageEnum,
} from '/@/enums/pageEnum'

const cccPaths = [UserWalletPageEnum.path as string, VipCenterPageEnum.path as string]

export function createStateGuard(router: Router) {
  router.beforeEach(async (to, from, next) => {
    if (to.path === MinePageEnum.path && appStore.getIsNeedBindMobile) {
      next({
        path: LoginPageEnum.path,
        replace: true,
      })
      return
    }
    next()
  })
}
