/*
 * @Author: wangdazhuang
 * @Date: 2022-06-23 17:28:12
 * @LastEditTime: 2023-08-17 11:56:59
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /new_zy_app/src/router/routes/modules/mine/works.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { MineworksPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/works/index.vue'
const works: AppRouteModule = {
  path: MineworksPageEnum.path,
  name: MineworksPageEnum.name,
  component,
}

export default works
