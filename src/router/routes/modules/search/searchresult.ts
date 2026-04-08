/*
 * @Author: zi_qi
 * @Date: 2023-03-03 10:50:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:57:09
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { SearchResultPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/search/result/index.vue'
const searchresult: AppRouteModule = {
  path: SearchResultPageEnum.path,
  name: SearchResultPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default searchresult
