/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 17:28:12
 * @LastEditTime: 2023-08-17 11:56:19
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/withdraw.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { WithDrawPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/withDraw/index.vue'
const withdraw: AppRouteModule = {
  path: WithDrawPageEnum.path,
  name: WithDrawPageEnum.name,
  component,
}

export default withdraw
