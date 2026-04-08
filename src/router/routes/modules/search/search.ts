/*
 * @Author: zi_qi
 * @Date: 2022-06-15 14:16:17
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:57:04
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { SearchPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/search/index.vue'
const search: AppRouteModule = {
  path: SearchPageEnum.path,
  name: SearchPageEnum.name,
  component,
}

export default search
