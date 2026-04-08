/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 21:58:14
 * @LastEditTime: 2023-08-17 11:55:35
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /nantong_app/src/router/routes/modules/mine/shareaction.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { ShareActionPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/shareaction/index.vue'
const shareaction: AppRouteModule = {
  path: ShareActionPageEnum.path,
  name: ShareActionPageEnum.name,
  component,
}

export default shareaction
