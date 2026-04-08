/*
 * @Author: zi_qi
 * @Date: 2023-02-04 10:34:07
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-07-17 14:56:04
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { AiNewPageEnum } from '/@/views/aiIframe/enums/pageEnum'
import component from '/@/views/aiIframe/index.vue'
const ai: AppRouteModule = {
  path: AiNewPageEnum.path,
  name: AiNewPageEnum.name,
  component,
  // meta: {
  //   keepAlive: true,
  // },
}

export default ai
