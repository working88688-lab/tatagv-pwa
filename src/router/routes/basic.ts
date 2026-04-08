/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/router/routes/basic.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:49:56
 * @Description:
 */
import type { AppRouteRecordRaw } from '/@/router/types'
import { NotFoundPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/sys/errorPage.vue'
// 404 on a page
export const PAGE_NOT_FOUND_ROUTE: AppRouteRecordRaw = {
  path: NotFoundPageEnum.path,
  name: NotFoundPageEnum.name,
  component,
}
export default PAGE_NOT_FOUND_ROUTE
