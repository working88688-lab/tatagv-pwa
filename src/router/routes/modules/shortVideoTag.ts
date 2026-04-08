/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/router/routes/modules/shortVideoTag.ts
 * @Date: 2023-03-15 15:30:42
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:51:37
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ShortVideoTagPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/shortVideoTag/index.vue'
const shortVideoTag: AppRouteModule = {
  path: ShortVideoTagPageEnum.path,
  name: ShortVideoTagPageEnum.name,
  component,
  props: true,
}

export default shortVideoTag
