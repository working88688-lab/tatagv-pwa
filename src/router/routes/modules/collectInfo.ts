/*
 * @Author: zi_qi
 * @Date: 2023-03-02 19:08:47
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:50:56
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'

import component from '/@/views/play/collectInfo/index.vue'
import { CollectInfoPageEnum } from '/@/enums/homePageEnum'
const collectInfo: AppRouteModule = {
  path: CollectInfoPageEnum.path,
  name: CollectInfoPageEnum.name,
  component,
  props: true,
  meta: {
    keepAlive: true,
  },
}

export default collectInfo
