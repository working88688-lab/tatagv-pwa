/*
 * @Author: zi_qi
 * @Date: 2022-02-09 16:22:50
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:26
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ActivityCenterPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/activityCenter/index.vue'
const activityCenter: AppRouteModule = {
  path: ActivityCenterPageEnum.path,
  name: ActivityCenterPageEnum.name,
  component,
}

export default activityCenter
