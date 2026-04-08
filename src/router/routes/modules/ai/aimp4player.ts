/*
 * @Author: wangdazhuang
 * @Date: 2023-10-13 15:01:06
 * @LastEditTime: 2023-10-24 15:12:43
 * @LastEditors: lichunfeng
 * @Description:
 * @FilePath: /pronhub_app/src/router/routes/modules/mine/aimp4player.ts
 */
import type { AppRouteModule } from '/@/router/types'
import { AIMp4playerPageEnum } from '/@/enums/aiPageEnum'
import aiplayer from '/@/views/ai/aiplayer/index.vue'
const aip: AppRouteModule = {
  path: AIMp4playerPageEnum.path,
  name: AIMp4playerPageEnum.name,
  component: aiplayer,
}
export default aip
