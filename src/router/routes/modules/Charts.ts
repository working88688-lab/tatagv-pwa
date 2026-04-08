/*
 * @Author: zi_qi
 * @Date: 2022-06-29 10:11:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:50:46
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ChartsPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/community/charts.vue'
const charts: AppRouteModule = {
  path: ChartsPageEnum.path,
  name: ChartsPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default charts
