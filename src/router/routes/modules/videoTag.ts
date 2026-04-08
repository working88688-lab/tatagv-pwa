/*
 * @Author: zi_qi
 * @Date: 2022-06-30 19:07:49
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:58
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { VideoTagPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/videoTag/index.vue'
const videoTag: AppRouteModule = {
  path: VideoTagPageEnum.path,
  name: VideoTagPageEnum.name,
  component,
  props: true,
  meta: {
    keepAlive: true,
  },
}

export default videoTag
