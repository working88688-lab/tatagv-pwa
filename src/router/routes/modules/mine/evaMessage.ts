/*
 * @Author: zi_qi
 * @Date: 2021-12-22 22:01:20
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:53:01
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { EvaMessagePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/evaMessage/index.vue'
const evaMessage: AppRouteModule = {
  path: EvaMessagePageEnum.path,
  name: EvaMessagePageEnum.name,
  component,
}

export default evaMessage
