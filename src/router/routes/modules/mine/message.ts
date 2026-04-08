/*
 * @Author: zi_qi
 * @Date: 2023-02-20 09:10:40
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:54:36
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { MessageCenterPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/message/index.vue'
const messagecenter: AppRouteModule = {
  path: MessageCenterPageEnum.path,
  name: MessageCenterPageEnum.name,
  component,
}

export default messagecenter
