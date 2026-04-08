/*
 * @Author: wangdazhuang
 * @Date: 2022-06-24 20:46:14
 * @LastEditTime: 2023-08-17 11:56:14
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/watchhistory.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { MineWatchHistoryPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/watchhistory/index.vue'
const watchhistory: AppRouteModule = {
  path: MineWatchHistoryPageEnum.path,
  name: MineWatchHistoryPageEnum.name,
  component,
}

export default watchhistory
