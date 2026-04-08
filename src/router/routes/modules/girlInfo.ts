/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/router/routes/modules/theFuck.ts
 * @Date: 2021-12-21 22:31:43
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:13
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { GirlInfoPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/meeting/index.vue'
const girlInfo: AppRouteModule = {
  path: GirlInfoPageEnum.path,
  name: GirlInfoPageEnum.name,
  component,
  props: true,
}

export default girlInfo
