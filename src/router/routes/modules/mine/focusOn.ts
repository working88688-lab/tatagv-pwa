/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 15:28:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:14
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { FocusOnPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/focusOn/index.vue'
const focusOn: AppRouteModule = {
  path: FocusOnPageEnum.path,
  name: FocusOnPageEnum.name,
  component,
}

export default focusOn
