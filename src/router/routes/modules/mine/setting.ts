/*
 * @Author: wangdazhuang
 * @Date: 2022-06-21 15:58:30
 * @LastEditTime: 2023-08-17 11:55:26
 * @LastEditors: zi_qi
 * @Description:
 * @FilePath: /occident_app/src/router/routes/modules/mine/setting.ts
 */

import type { AppRouteModule } from '/@/router/types'
import { SettingPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/setting/index.vue'
const userConfig: AppRouteModule = {
  path: SettingPageEnum.path,
  name: SettingPageEnum.name,
  component,
}

export default userConfig
