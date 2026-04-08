/*
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:28:22
 * @LastEditTime: 2023-08-17 11:55:11
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/minelike.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { MineSpreadProfitDetailPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/spreadprofitdetail/index.vue'
const minespreadprofitdetail: AppRouteModule = {
  path: MineSpreadProfitDetailPageEnum.path,
  name: MineSpreadProfitDetailPageEnum.name,
  component,
}

export default minespreadprofitdetail
