/*
 * @Author: zi_qi
 * @Date: 2021-12-22 22:02:06
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:33
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { AnnMessagePageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/annMessage/index.vue'
const annMessage: AppRouteModule = {
  path: AnnMessagePageEnum.path,
  name: AnnMessagePageEnum.name,
  component,
}

export default annMessage
