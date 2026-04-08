/*
 * @Author: zi_qi
 * @Date: 2021-12-22 22:00:14
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:30
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { LikeMessagePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/likeMessage/index.vue'
const likeMessage: AppRouteModule = {
  path: LikeMessagePageEnum.path,
  name: LikeMessagePageEnum.name,
  component,
}

export default likeMessage
