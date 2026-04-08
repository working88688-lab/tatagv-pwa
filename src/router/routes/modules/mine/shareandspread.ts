/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 21:58:14
 * @LastEditTime: 2023-08-17 11:55:40
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/shareandspread.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { ShareAndSpreadPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/share/index.vue'
const shareandspread: AppRouteModule = {
  path: ShareAndSpreadPageEnum.path,
  name: ShareAndSpreadPageEnum.name,
  component,
}

export default shareandspread
