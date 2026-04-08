/*
 * @Author: zi_qi
 * @Date: 2021-12-09 11:46:50
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:50
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ContactOfficialPageEnum } from '/@/enums/pageEnum'

import component from '/@/views/mine/contactOfficial/index.vue'
const contactOfficial: AppRouteModule = {
  path: ContactOfficialPageEnum.path,
  name: ContactOfficialPageEnum.name,
  component,
}

export default contactOfficial
