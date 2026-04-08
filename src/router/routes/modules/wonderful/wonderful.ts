/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 15:28:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:57:14
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { WonderfulPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/wonderful/index.vue'
const wonderful: AppRouteModule = {
  path: WonderfulPageEnum.path,
  name: WonderfulPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default wonderful
