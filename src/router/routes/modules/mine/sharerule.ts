/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 21:58:14
 * @LastEditTime: 2023-08-17 11:55:45
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /nantong_app/src/router/routes/modules/mine/sharerule.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { ShareRulePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/sharerule/index.vue'
const sharerule: AppRouteModule = {
  path: ShareRulePageEnum.path,
  name: ShareRulePageEnum.name,
  component,
}

export default sharerule
