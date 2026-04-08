/*
 * @Author: wangdazhuang
 * @Date: 2022-07-04 14:38:06
 * @LastEditTime: 2023-08-17 11:55:21
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/rechargeList.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { RechargeListPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/rechargeList/index.vue'
const rechargeList: AppRouteModule = {
  path: RechargeListPageEnum.path,
  name: RechargeListPageEnum.name,
  component,
}

export default rechargeList
