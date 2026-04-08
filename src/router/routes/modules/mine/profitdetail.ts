/*
 * @Author: wangdazhuang
 * @Date: 2022-06-25 15:53:57
 * @LastEditTime: 2023-08-17 11:55:16
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/profitdetail.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { ProfitDetailPageEnum } from '/@/enums/pageEnum'
import component from '/@/views/mine/profitdetail/index.vue'

const profitdetail: AppRouteModule = {
  path: ProfitDetailPageEnum.path,
  name: ProfitDetailPageEnum.name,
  component,
}

export default profitdetail
