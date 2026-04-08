/*
 * @Author: zi_qi
 * @Date: 2021-12-28 13:59:49
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:50:27
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ActivityIframePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/activityIframe/index.vue'
const activityIframe: AppRouteModule = {
  path: ActivityIframePageEnum.path,
  name: ActivityIframePageEnum.name,
  component,
  props: true,
}

export default activityIframe
