/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/router/routes/modules/shortVideoPlay.ts
 * @Date: 2022-07-05 22:05:34
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:30
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ShortVideoPlayPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/shortVideoPlay/index.vue'
const shortVideoPlay: AppRouteModule = {
  path: ShortVideoPlayPageEnum.path,
  name: ShortVideoPlayPageEnum.name,
  component,
}

export default shortVideoPlay
