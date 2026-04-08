/*
 * @Author: zi_qi
 * @Date: 2023-02-04 10:34:07
 * @LastEditors: wdz
 * @LastEditTime: 2025-08-09 16:10:54
 * @Description:
 */
import { AiPageEnum } from '../../../../enums/aiPageEnum'
import type { AppRouteModule } from '/@/router/types'
// import { AiNewPageEnum } from '/@/views/aiIframe/enums/pageEnum'
import component from '/@/views/ai/index.vue'
const ai: AppRouteModule = {
  path: AiPageEnum.path,
  name: AiPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default ai
