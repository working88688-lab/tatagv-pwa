/*
 * @Author: wangdazhuang
 * @Date: 2022-06-22 15:10:17
 * @LastEditTime: 2023-08-17 11:55:50
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /pronhub_app/src/router/routes/modules/mine/exchangeVip.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { MineSpreadPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/spread/index.vue'
const msp: AppRouteModule = {
  path: MineSpreadPageEnum.path,
  name: MineSpreadPageEnum.name,
  component,
}
export default msp
