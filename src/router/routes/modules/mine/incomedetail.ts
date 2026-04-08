/*
 * @Author: wangdazhuang
 * @Date: 2022-08-29 15:56:00
 * @LastEditTime: 2023-08-17 11:54:20
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /cm_app/src/router/routes/modules/mine/incomedetail.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { IncomeDetailPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/incomedetail/index.vue'
const incomedetail: AppRouteModule = {
  path: IncomeDetailPageEnum.path,
  name: IncomeDetailPageEnum.name,
  component,
}

export default incomedetail
