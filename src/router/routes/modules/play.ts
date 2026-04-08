/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/store/modules/play.ts
 * @Date: 2021-11-09 21:55:52
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:19
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { PlayPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/play/index.vue'
const play: AppRouteModule = {
  path: PlayPageEnum.path,
  name: PlayPageEnum.name,
  component,
  props: true,
}

export default play
