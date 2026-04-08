/*
 * @Author: zi_qi
 * @Date: 2022-05-10 19:18:51
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 11:17:38
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'

import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { reactive } from 'vue'

enum Api {
  /** 关键词搜索 */
  keyworkSearch = `/search/keyWord`,
}

const listKeys = ['videoList', 'videoList', 'videoList', 'videoList', 'portrayList', 'userList']
/**
 * @description: 根据关键词搜索
 */
export const useFetchByKeyWord = <T>({
  searchType,
  searchWord,
}: {
  /** 搜索类型  1、长视频 2、短视频 3、电影,4、基图 5、用户 */
  searchType: number
  /** 搜索关键词 */
  searchWord: string
}) => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 20,
    searchType,
    searchWord,
  })
  const listKey = listKeys[searchType]

  const fetch = (returnData?: {
    data: {
      domain: string
      portrayList: T[]
      userList: T[]
      videoList: T[]
    }
    dataList: T[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      videoList: T[]
      userList: T[]
      portrayList: T[]
    }>({
      url: Api.keyworkSearch,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual: true,
      isNoMore(r) {
        // @ts-ignore
        if (!r) return true
        // @ts-ignore
        if (!r[listKey]) return true
        // @ts-ignore
        return r[listKey].length < fetchParams.pageSize
      },
      formatResult({ domain, ...rest }) {
        // @ts-ignore
        const a = splicingDomainByObject(domain, rest)

        return {
          domain,
          ...a,
        }
      },
    }),
  }
}
