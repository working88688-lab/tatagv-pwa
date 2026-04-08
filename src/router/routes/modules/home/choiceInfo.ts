/*
 * @Author: zi_qi
 * @Date: 2023-03-02 11:34:27
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:03
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ChoiceInfoPageEnum } from '/@/enums/homePageEnum'

import component from '/@/views/home/choiceInfo/index.vue'
const choiceInfo: AppRouteModule = {
  path: ChoiceInfoPageEnum.path,
  name: ChoiceInfoPageEnum.name,
  component,
  meta: {
    keepAlive: true,
  },
}

export default choiceInfo
