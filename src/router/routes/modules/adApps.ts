/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/router/routes/modules/theFuck.ts
 * @Date: 2021-12-21 22:31:43
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:13
 * @Description:
 */
import { AdAppsPageEnum } from '/@/enums/pageEnum'
import type { AppRouteModule } from '/@/router/types'

import component from '/@/views/adApps/index.vue'
const adApps: AppRouteModule = {
  path: AdAppsPageEnum.path,
  name: AdAppsPageEnum.name,
  component,
}

export default adApps
