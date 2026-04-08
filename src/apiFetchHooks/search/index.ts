/*
 * @Author: ZhangXin
 * @Date: 2022-07-04 11:44:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 10:34:51
 * @FilePath: /occident_app/src/apiFetchHooks/search/index.ts
 * @Description:
 */

import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { ParentTagType, TagType, VideoType } from '/@/models/video'
import { StudioType, SearchHotWordType } from '/@/models/search'

enum API {
  /** 获取搜索模块历史记录热词列表 */
  getSearchHistoryHotWordList = '/video/hot/list',
  /** 获取搜索模块关键词搜索结果视频列表 */
  getSearchResultVideoListByKeyword = '/search/keyWord',
  /** 获取搜索模块关键词搜索结果工作室男女优列表 */
  getSearchResultStudioAndActorListByKeyword = '/studio/searchByName',
  /** 获取搜索模块精选推荐列表 */
  getFeatureRecommend = '/search/getFeatureRecommend',
  /******************** */
  /** 热门标签 */
  hottag = `/video/tags/getHotTags`,
  /** 标签列表 */
  tagList = `/video/tags/getVideoTags`,
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/** 标签列表 */
export const fetchSearchTagList = () =>
  useRequest(
    () =>
      defHttp.get<{ data: ParentTagType[] }>({
        url: API.tagList,
      }),
    {
      manual,
      formatResult({ data }) {
        return data
      },
    }
  )
/** 热门标签 */
export const fetchSearchHotTags = () =>
  useRequest(
    () =>
      defHttp.get<{ data: TagType[] }>({
        url: API.hottag,
      }),
    {
      manual,
      formatResult({ data }) {
        return data
      },
    }
  )

/**
 * @description: 获取搜索模块历史记录热词列表
 * @return {*}
 */
export const fetchSearchHistoryHotWordList = () =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; list: SearchHotWordType[] }>({
        url: API.getSearchHistoryHotWordList,
      }),
    {
      formatResult({ list }) {
        return list
      },
    }
  )

/**
 * @description: 获取搜索模块推荐视频列表
 * @return {*}
 */
// export const fetchSearchHistoryHotVideoList = (videoMark:number) =>
//   useRequest(
//     () =>
//       defHttp.get<{ domain: string; data: VideoType[] }>({
//         url: API.getFeatureRecommend,
//       }),
//     {
//       listKey,
//       formatResult({ domain, data }) {
//         return {
//           domain,
//           data: splicingDomainByArray(domain, data),
//         }
//       },
//     }
//   )

export const fetchSearchHistoryHotVideoList = (videoMark: number) => {
  const fetchParams = reactive({
    pageSize,
    page: 1,
    videoMark,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: API.getFeatureRecommend,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/** 
 @description: 获取搜索模块关键词搜索结果视频列表
 * @param {searchWord} 关键词
 * @return {*}
 */

export const fetchSearchResultVideoListByKeyword = (searchWord: string, videoMark: number) => {
  const fetchParams = reactive({
    pageSize,
    page: 1,
    searchWord,
    videoMark,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
      totalNum: number
    }>({
      url: API.getSearchResultVideoListByKeyword,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data, totalNum }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
          totalNum,
        }
      },
    }),
  }
}

/** 
 @description: 获取搜索模块关键词搜索结果工作室男女优列表
 * @param {searchWord} 关键词
 * @return {*}
 */

export const fetchSearchResultStudioAndActorListByKeyword = (searchWord: string) => {
  const fetchParams = reactive({
    pageSize,
    page: 1,
    name: searchWord,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: StudioType[]
    }
    dataList: StudioType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: StudioType[]
    }>({
      url: API.getSearchResultStudioAndActorListByKeyword,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 获取搜索模块精选推荐列表
 */
export function getFeatureRecommend() {
  return defHttp.get({
    url: API.getFeatureRecommend,
  })
}
