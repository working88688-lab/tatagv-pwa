/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/apiFetchHooks/video/short.ts
 * @Date: 2022-10-14 10:59:20
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-16 10:12:49
 * @Description:
 */
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import type { VideoType } from '/@/models/video'
import { splicingDomainByArray } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 短视频列表 */
  shortVideos = `/short/video/getShortRecommend`,
  /** 关注的短视频列表 */
  attentionVideos = `/short/video/attentionVideo`,
  /** 根据标签获取短视频列表 */
  queryShortVideoByTag = `/short/video/queryShortVideoByTag`,
}

const listKey = 'data'
const manual = true
const pageSize = 10
const page = 1
const lastId = 0

/**
 * @description: 短视频 推荐列表
 * @return {*}
 */
export const useFetchShortVideoList = () => {
  const fetchParams = reactive({
    page,
    pageSize,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.shortVideos,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    manual,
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
 * @description: 短视频,关注列表
 * @return {*}
 */
export const useFetchAttentionShortVideoList = () => {
  const fetchParams = reactive({
    page,
    pageSize,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.attentionVideos,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    manual,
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
 * @description: 根据标签获取短视频列表
 * @return {*}
 */
export const useFetchQueryShortVideosByTag = ({
  choiceSort,
  tagTitle,
}: {
  tagTitle: string
  /** 1: 最新, 2: 最热 */
  choiceSort: 1 | 2
}) => {
  const fetchParams = reactive({
    page,
    pageSize,
    tagTitle,
    choiceSort,
  })

  function fetch(returnData?: {
    data: {
      data: VideoType[]
      domain: string
    }
    dataList: VideoType[]
  }) {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.queryShortVideoByTag,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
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
    }),
  }
}
