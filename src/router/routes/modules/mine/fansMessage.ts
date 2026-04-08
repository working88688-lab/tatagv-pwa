/*
 * @Author: zi_qi
 * @Date: 2021-12-22 21:59:12
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:08
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { FansMessagePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/fansMessage/index.vue'
const fansMessage: AppRouteModule = {
  path: FansMessagePageEnum.path,
  name: FansMessagePageEnum.name,
  component,
}

export default fansMessage
