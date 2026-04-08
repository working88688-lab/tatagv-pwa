/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 15:28:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:53:08
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { FansPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/fans/index.vue'
const fans: AppRouteModule = {
  path: FansPageEnum.path,
  name: FansPageEnum.name,
  component,
}

export default fans
