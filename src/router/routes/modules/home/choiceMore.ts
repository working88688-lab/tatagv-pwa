/*
 * @Author: zi_qi
 * @Date: 2023-03-02 10:37:30
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:52:13
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ChoiceMorePageEnum } from '/@/enums/homePageEnum'

import component from '/@/views/home/choiceMore/index.vue'
const choiceMore: AppRouteModule = {
  path: ChoiceMorePageEnum.path,
  name: ChoiceMorePageEnum.name,
  component,
}

export default choiceMore
