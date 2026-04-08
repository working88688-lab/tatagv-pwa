/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/apiFetchHooks/fiction/index.ts
 * @Date: 2021-10-16 16:02:48
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-25 11:59:21
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import type {
  FictionClassType,
  FictionBaseType,
  FictionHotInfoType,
  FictionAnchorType,
  FictionStationType,
  FictionChapterType,
  FictionTagType,
  FictionSearchHotWord,
  FictionStationAndClassifyType,
} from '/@/models/fiction'

import type { FictionSortEnum, FictionSpaceEnum } from '/@/enums/fictionEnum'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { reactive } from 'vue'

/**
 * @description: 所有api接口
 * @enum
 * @property {string} Api.fictionClassList 获取小说分类
 * @property {string} Api.fictionBaseList 根据分类获取小说列表
 * @property {string} Api.fictionBaseInfo 获取小说基本详情
 * @property {string} Api.fictionHotList 小说热搜榜
 * @property {string} Api.fictionStation 频道列表
 * @property {string} Api.fictionStationChange 频道换一换
 * @property {string} Api.fictionStationMore 频道更多
 * @property {string} Api.fictionByTag 标签(搜索页)
 * @property {string} Api.fictionAnchorList 主播列表
 * @property {string} Api.fictionChapterInfo 获取小说章节详情(text audio 通用)
 * @property {string} Api.fictionLike 收藏小说,取消收藏小说
 *
 */
enum Api {
  /** 获取小说分类 */
  fictionClassList = `/fiction/other/classList`,
  /** 根据分类获取小说列表 */
  fictionBaseList = `/fiction/base/findList`,
  /** 获取小说基本详情 */
  fictionBaseInfo = `/fiction/base/info`,
  /** 小说热搜榜 */
  fictionHotList = `/fiction/hotSearch/getFictionHotSearchAll`,
  /** 频道列表 */
  fictionStation = `/fiction/station/getFictionStation`,
  /** 频道换一换 */
  fictionStationChange = `/fiction/station/changeStationFiction`,
  /** 频道更多 */
  fictionStationMore = `/fiction/station/getStationFictionMore`,
  /** 标签 */
  fictionByTag = `/fiction/base/findListByTag`,
  /** 主播列表 */
  fictionAnchorList = `/fiction/anchor/getFictionAnchorList`,
  /** 获取小说章节详情(text audio 通用) */
  fictionChapterInfo = `/fiction/base/chapterInfo`,
  /** 收藏小说,取消收藏小说 */
  fictionLike = `/fiction/like/submit`,
  /** 获取所有小说标签 */
  fictionTagList = `/fiction/other/tagList`,
  /** 小说搜索 */
  fictionSearch = `/fiction/base/searchList`,
  /** 获取推荐小说 */
  fictionRec = '/fiction/base/getRec',
  /** 热词(热门标签) */
  fictionHotWord = '/fiction/other/hotWordList',
  /** 专享页, 热门小说,热门有声小说,热门性爱视频 */
  indexRecommendData = '/fiction/base/indexRecommendData',
}

const manual = true
const listKey = 'data'
const page = 1
const lastId = 0
const pageSize = 30

/**
 * @description: 首页推荐的小说
 * @param {*}
 * @return {*}
 */
export const useFetchIndexRecommendData = () =>
  useRequest(
    defHttp.get<{
      domain: string
      data: {
        audio: FictionBaseType[]
        soundRecord: FictionBaseType[]
        text: FictionBaseType[]
      }
    }>({
      url: Api.indexRecommendData,
    }),
    {
      formatResult({ domain, data }) {
        const { audio, soundRecord, text } = data
        return {
          audio: splicingDomainByArray(domain, audio),
          soundRecord: splicingDomainByArray(domain, soundRecord),
          text: splicingDomainByArray(domain, text),
        }
      },
    }
  )

/**
 * @description: 拉取小说分类
 */
export const useFetchFictionClassList = (params: Pick<FictionClassType, 'fictionType'>) =>
  useRequest(
    defHttp.get<{
      data: FictionClassType[]
    }>({
      url: Api.fictionClassList,
      params,
    }),
    {
      formatResult({ data }) {
        return data
      },
    }
  )

/**
 * @description: 拉取小说列表接口返回
 */
export interface FetchFictionBaseListResponse {
  domain: string
  data: FictionBaseType[]
}
/**
 * @description: 根据小说分类,标签,拉取小说
 */
export const useFetchFictionBaseList = ({
  classId,
  orderType,
  tagIds,
  fictionSpace,
}: {
  classId: number | string
  orderType?: number
  tagIds: number[]
  fictionSpace?: number
}) => {
  const fetchParams = reactive({
    classId,
    orderType,
    tagIds,
    fictionSpace,
    page,
    pageSize: 15,
  })

  const fetch = (returnData: {
    data: FetchFictionBaseListResponse
    dataList: FetchFictionBaseListResponse['data']
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.post<FetchFictionBaseListResponse>({
      url: Api.fictionBaseList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data.length < 15 : false
      },
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 获取小说详情
 * @param {object} params
 * @return {*}
 */
export const usefetchFictionBaseInfo = (fictionId: number | string) =>
  useRequest(
    () =>
      defHttp.get<FictionBaseType>({
        url: Api.fictionBaseInfo,
        params: { fictionId },
      }),
    {
      manual,
      formatResult({ domain, ...rest }) {
        return {
          domain,
          ...splicingDomainByObject(domain, rest),
        }
      },
    }
  )

/**
 * @description: 小说热搜接口参数
 */
export interface FetchFictionHotListParams extends Pick<FictionBaseType, 'fictionType'> {
  /** 最后一条数据的id */
  lastId: number
  /** 页面量 */
  pageSize: number
}
/**
 * @description: 小说热搜接口返回数据
 */
export interface FetchFictionHotListResponse {
  data: FictionHotInfoType[]
}
/**
 * @description: 获取热搜数据
 * @param {Parameters} params
 * @return {*}
 */
export const useFetchFictionHotList = () =>
  useRequest(
    (params: FetchFictionHotListParams) =>
      defHttp.get<FetchFictionHotListResponse>({
        url: Api.fictionHotList,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description:  获取有声读物-频道数据
 */
export const useFetchFictionStation = () => {
  return useLoadMore(
    () =>
      defHttp.get<{ data: FictionStationAndClassifyType[]; domain: string }>({
        url: Api.fictionStation,
      }),
    {
      listKey,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )
}

/**
 * @description: 有声读物频道数据-(有声小说-换一换)
 */
export const useChangeFictionStation = () =>
  useRequest(
    (params: { lastId: number; pageSize: number; stationId: number }) =>
      defHttp.get<{ data: FictionStationType['fictionBaseList']; domain: string }>({
        url: Api.fictionStationChange,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

interface FetchFictionStationMoreResponse {
  data: FictionBaseType[]
  domain: string
}

/**
 * @description: 有声读物 频道 更多
 * @param {number} stationId
 * @return {*}
 */
export const useFetchFictionStationMore = ({
  stationId,
  orderType,
  fictionSpace,
}: {
  stationId: number | string
  orderType?: number
  fictionSpace?: number
}) => {
  const fetchParams = reactive({
    stationId,
    fictionSpace,
    orderType,
    page,
    pageSize: 15,
  })

  const fetch = (returnData?: {
    data: FetchFictionStationMoreResponse
    dataList: FictionBaseType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.get<FetchFictionStationMoreResponse>({
      url: Api.fictionStationMore,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data.length < 15 : false
      },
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
 * @description: 音频小说,  根据标签搜索
 * @param {*}
 * @return {*}
 */
interface FetchFictionByTagResponse {
  data: FictionBaseType[]
  domain: string
}

export const useFetchFictionByTag = (tagId: number) => {
  const fetchParams = {
    page: 1,
    tagId,
    pageSize,
  }

  const fetch = (returnData?: {
    data: FetchFictionByTagResponse
    dataList: FetchFictionByTagResponse['data']
  }) => {
    if (returnData?.data?.data?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.get<FetchFictionByTagResponse>({
      url: Api.fictionByTag,
      params: fetchParams,
    })
  }
  return useLoadMore(fetch, {
    listKey,
    isNoMore(r) {
      return r ? r.data.length < pageSize : false
    },
  })
}

interface FetchFictionAnchorListResponse {
  data: FictionAnchorType[]
  domain: string
}
/**
 * @description: 拉取主播列表
 * @param {*}
 * @return {*}
 */
export const useFetchFictionAnchorList = () => {
  const fetchParams = {
    lastId,
    pageSize,
  }

  const fetch = (returnData: {
    data: FetchFictionAnchorListResponse
    dataList: FetchFictionAnchorListResponse['data']
  }) => {
    if (returnData?.data?.data?.length) {
      const length = returnData?.data?.data?.length
      fetchParams.lastId = returnData.data.data[length - 1].anchorId
    } else {
      fetchParams.lastId = lastId
    }
    return defHttp.get<{ data: FictionAnchorType[]; domain: string }>({
      url: Api.fictionAnchorList,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    listKey,
    isNoMore(r) {
      return r ? r.data.length < pageSize : false
    },
    formatResult({ domain, data }) {
      return {
        domain,
        data: splicingDomainByArray(domain, data),
      }
    },
  })
}

/**
 * @description: 获取小说章节详情
 * @param {*}
 * @return {*}
 */
export const useFetchFictionChapterInfo = () =>
  useRequest(
    (params: {
      /** 章节Id */
      chapterId: number | string
      /** 小说Id */
      fictionId: number | string
    }) =>
      defHttp.get<FictionChapterType>({
        url: Api.fictionChapterInfo,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 收藏小说,取消收藏小说
 * @param {*}
 * @return {*}
 */
export const useFetchFictionLike = (params: {
  /** 小说id */
  fictionIds: number[]
  /** 小说Id */
  isLike: boolean
}) =>
  useRequest(
    () =>
      defHttp.post({
        url: Api.fictionLike,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 获取小说标签
 * @param {*}
 * @return {*}
 */
export const useFetchFictionTagList = (params: {
  /** 标签类型：1、文字小说 2、音频小说 */
  tagType: number
}) =>
  useRequest(() =>
    defHttp.get<FictionTagType[]>({
      url: Api.fictionTagList,
      params,
    })
  )

/**
 * @description: 搜索小说
 * @param {*}
 * @return {*}
 */
export const useFetchFictionSearch = () =>
  useRequest(
    (
      params: Pick<FictionBaseType, 'fictionType'> & {
        searchWord: string
        page: number
        pageSize: number
      }
    ) =>
      defHttp.get<{
        audioTotal: number
        textTotal: number
        fictionList: FictionBaseType[]
        domain: string
      }>({
        url: Api.fictionSearch,
        params,
      }),
    {
      manual,
      formatResult({ domain, fictionList, ...rest }) {
        return {
          ...rest,
          domain,
          fictionList: splicingDomainByArray(domain, fictionList),
        }
      },
    }
  )

/**
 * @description: 获取推荐小说
 * @param {object} params
 * @return {*}
 */
export const useFetchFictionRec = (params: { fictionId: number }) =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: FictionBaseType[] }>({
        url: Api.fictionRec,
        params,
      }),
    {
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

/**
 * @description: 获取搜索页 热门标签
 * @param {*}
 * @return {*}
 */
export const useFetchFictionHotWord = () =>
  useRequest(() =>
    defHttp.get<{
      data: FictionSearchHotWord[]
    }>({
      url: Api.fictionHotWord,
    })
  )
