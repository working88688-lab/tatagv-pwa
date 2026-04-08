/*
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:28:22
 * @LastEditTime: 2023-08-17 11:55:06
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/minelike.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { MineLikePageEnum } from '/@/enums/pageEnum'
import component from '/@/views/mine/like/index.vue'

const like: AppRouteModule = {
  path: MineLikePageEnum.path,
  name: MineLikePageEnum.name,
  component,
}

export default like
