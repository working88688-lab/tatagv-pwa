/*
 * @Author: wangdazhuang
 * @Date: 2022-06-22 15:10:17
 * @LastEditTime: 2023-08-17 11:52:44
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/bindMobile.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { WorksCollectionDetailPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/collectiondetail/index.vue'
const workscollectiondetail: AppRouteModule = {
  path: WorksCollectionDetailPageEnum.path,
  name: WorksCollectionDetailPageEnum.name,
  component,
  props: true,
}

export default workscollectiondetail
