/*
 * @Author: wangdazhuang
 * @Date: 2022-06-22 21:12:07
 * @LastEditTime: 2023-08-17 11:56:04
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/wallet.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { UserWalletPageEnum } from '/@/enums/pageEnum'
import component from '/@/views/mine/wallet/index.vue'

const wallet: AppRouteModule = {
  path: UserWalletPageEnum.path,
  name: UserWalletPageEnum.name,
  component,
}

export default wallet
