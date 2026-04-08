/*
 * @Author: wangdazhuang
 * @Date: 2022-10-12 14:46:28
 * @LastEditTime: 2023-08-17 11:55:59
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /pronhub_app/src/router/routes/modules/mine/share.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { VipCenterPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/vip/index.vue'
const v: AppRouteModule = {
  path: VipCenterPageEnum.path,
  name: VipCenterPageEnum.name,
  component,
}

export default v
