/*
 * @Author: wangdazhuang
 * @Date: 2023-02-28 19:33:06
 * @LastEditTime: 2023-08-17 11:52:39
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /nantong_app/src/router/routes/modules/mine/bindMobile.ts
 */
/*
 * @Author: wangdazhuang
 * @Date: 2022-06-22 15:10:17
 * @LastEditTime: 2022-06-22 15:10:32
 * @LastEditors: wangdazhuang
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/bindMobile.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { BindMobilePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/bindMobile/index.vue'
const bindMobile: AppRouteModule = {
  path: BindMobilePageEnum.path,
  name: BindMobilePageEnum.name,
  component,
  props: true,
}

export default bindMobile
