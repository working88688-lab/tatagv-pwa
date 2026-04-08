/*
 * @Author: lichunfeng
 * @Date: 2022-06-17 11:05:30
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-08-17 11:50:33
 * @Description:
 */
import type { AppRouteModule } from '/@/router/types'
import { ApplyBloggerPageEnum } from '/@/enums/pageEnum'
import component from '/@/views/applyBlogger/index.vue'

const applyBlogger: AppRouteModule = {
  path: ApplyBloggerPageEnum.path,
  name: ApplyBloggerPageEnum.name,
  component,
}

export default applyBlogger
