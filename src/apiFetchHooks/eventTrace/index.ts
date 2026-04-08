import { defHttp } from '/@/utils/http/axios'
import { useRequest } from 'vue-request'

enum Api {
  /** 上报开屏页关闭 */
  reportStartPageClose = '/eventTrace/report/startPageClose',
}

/**
 * 上报开屏页关闭
 */
export function useReportStartPageClose() {
  return defHttp.get({ url: Api.reportStartPageClose })
}
