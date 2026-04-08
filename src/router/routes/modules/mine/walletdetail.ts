/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 17:08:43
 * @LastEditTime: 2023-08-17 11:56:09
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/walletdetail.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { UserWalletDetailsPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/wallet/details.vue'
const walletDetails: AppRouteModule = {
  path: UserWalletDetailsPageEnum.path,
  name: UserWalletDetailsPageEnum.name,
  component,
}

export default walletDetails
