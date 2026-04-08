/*
 * @Author: lichunfeng
 * @Date: 2023-10-24 15:01:19
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-10-24 15:12:49
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { AIOrdersPageEnum } from '/@/enums/aiPageEnum'
import aiorders from '/@/views/ai/aiorders/index.vue'
const aios: AppRouteModule = {
  path: AIOrdersPageEnum.path,
  name: AIOrdersPageEnum.name,
  component: aiorders,
  meta: {
    keepAlive: true,
  },
}
export default aios
