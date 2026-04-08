/*
 * @Author: wangdazhuang
 * @Date: 2022-06-25 15:44:36
 * @LastEditTime: 2023-08-17 11:55:55
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/spreaddata.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { SpreadDataageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/spreaddata/index.vue'
const spreaddata: AppRouteModule = {
  path: SpreadDataageEnum.path,
  name: SpreadDataageEnum.name,
  component,
}

export default spreaddata
