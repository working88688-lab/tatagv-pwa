import { HomePageActivityType } from '/@/models/activity'
import { defHttp } from '/@/utils/http/axios'
// import { useRequest } from 'vue-request'

enum Api {
  /** 获取首页活动配置 */
  getActivityConfig = '/activity/config/index',
}

export const useFetchHomePageActivity = () => {
  return defHttp.get<HomePageActivityType>({ url: Api.getActivityConfig })
}
