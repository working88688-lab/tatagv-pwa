/*
 * @Author: zi_qi
 * @Date: 2021-12-09 11:46:50
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:56
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { CreateCollectionPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/createcolection/index.vue'
const crcollection: AppRouteModule = {
  path: CreateCollectionPageEnum.path,
  name: CreateCollectionPageEnum.name,
  component,
}

export default crcollection
