/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/router/routes/modules/portrayDetail.ts
 * @Date: 2023-03-03 17:35:52
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:25
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { PortrayDetailPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/portray/index.vue'
const portrayDetail: AppRouteModule = {
  path: PortrayDetailPageEnum.path,
  name: PortrayDetailPageEnum.name,
  component,
  props: true,
}

export default portrayDetail
