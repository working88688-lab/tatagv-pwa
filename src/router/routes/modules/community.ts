/*
 * @Author: lichunfeng
 * @Date: 2022-06-17 11:05:30
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:07
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { CommunityPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/community/index.vue'
const community: AppRouteModule = {
  path: CommunityPageEnum.path,
  name: CommunityPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default community
