/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/apiFetchHooks/active/index.ts
 * @Date: 2021-09-27 12:14:51
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-10-15 17:48:05
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import type { ActiveType } from '/@/models/active'
import { splicingDomainByArray } from '/@/utils'
import { useLoadMore, useRequest } from 'vue-request'
import { reactive } from 'vue'

enum Api {
  /** 拉取活动列表 */
  activeList = '/activity/getActivityList',
}
const manual = true


/**
 * @description: 拉取活动列表
 */
export const useFetchActiveList = () => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 10,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      data: ActiveType[]
    }
    dataList: ActiveType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: ActiveType[]
    }>({
      url: Api.activeList,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (v) => (v ? v.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return { data: splicingDomainByArray(domain, data) }
      },
    }),
  }
}
