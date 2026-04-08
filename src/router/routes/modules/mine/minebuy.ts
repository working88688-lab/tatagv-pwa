/*
 * @Author: zi_qi
 * @Date: 2023-02-20 09:10:40
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:46
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { MineBuyPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/buy/index.vue'
const buy: AppRouteModule = {
  path: MineBuyPageEnum.path,
  name: MineBuyPageEnum.name,
  component,
}

export default buy
