/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 15:28:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:52
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { VideoPosterPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/videoPoster/index.vue'
const videoPoster: AppRouteModule = {
  path: VideoPosterPageEnum.path,
  name: VideoPosterPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default videoPoster
