/*
 * @Author: zi_qi
 * @Date: 2022-02-22 16:51:14
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-02-22 16:52:50
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useLoadMore } from 'vue-request'
import { reactive } from 'vue'
import { ShareUserItem } from '/@/models/mine/share'

enum Api {
  shareList = '/user/getUserProcess',
}
const manual = true

/**
 * @description: 推广用户列表
 */
export const shareUserList = (day: string) => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 10,
    day,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      data: ShareUserItem[]
      total: number
    }
    dataList: ShareUserItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: ShareUserItem[]
      total: number
    }>({
      url: Api.shareList,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (v) => (v ? v.data.length < fetchParams.pageSize : false),
    }),
  }
}
