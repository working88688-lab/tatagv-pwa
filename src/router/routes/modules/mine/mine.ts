/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 15:28:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:40
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { MinePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/index.vue'
const mine: AppRouteModule = {
  path: MinePageEnum.path,
  name: MinePageEnum.name,
  component,
}

export default mine
