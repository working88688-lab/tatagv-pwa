/*
 * @Author: zi_qi
 * @Date: 2022-06-29 10:11:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:19
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { StationMorePageEnum } from '/@/enums/homePageEnum'

import component from '/@/views/home/stationMore/index.vue'
const stationMore: AppRouteModule = {
  path: StationMorePageEnum.path,
  name: StationMorePageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default stationMore
