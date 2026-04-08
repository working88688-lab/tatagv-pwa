/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/router/routes/modules/theFuck.ts
 * @Date: 2021-12-21 22:31:43
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:47
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { StudioInfoPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/studioInfo/index.vue'
const studioInfo: AppRouteModule = {
  path: StudioInfoPageEnum.path,
  name: StudioInfoPageEnum.name,
  component,
  props: true,
  meta: {
    keepAlive: true,
  },
}

export default studioInfo
