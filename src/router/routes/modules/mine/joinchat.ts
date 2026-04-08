/*
 * @Author: wangdazhuang
 * @Date: 2022-06-21 14:52:56
 * @LastEditTime: 2023-08-17 11:54:25
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/joinchat.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { JoinChatPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/joinChat/index.vue'
const joinChat: AppRouteModule = {
  path: JoinChatPageEnum.path,
  name: JoinChatPageEnum.name,
  component,
}

export default joinChat
