/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/apiFetchHooks/video/exclusive.ts
 * @Date: 2022-01-05 11:40:56
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-01-05 20:43:04
 * @Description:
 */

import type { VideoDetailType } from '/@/models/video/play'
import type { VideoType } from '/@/models/video'
import type { StationVideoType } from '/@/models/station'
import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { VideoMarkEnum, VideoPayTypeEnum, VideoSortEnum } from '/@/enums/videoEnum'
import type { ContentVideoType } from '/@/models/content'

/**
 * @description: 所有api接口
 * @enum
 */
enum Api {
  /** 拉取专享-VIP会员和钻石 两个tab的模块视频 */
  getExclusiveFeaturedVideo = `/video/getExclusiveFeaturedVideo`,
  /** 专享-VIP会员和钻石,模块视频,换一换 */
  changeExclusiveFeaturedVideo = `/video/changeExclusiveFeatured`,
  /** 专享-VIP会员和钻石, 更多 */
  exclusiveFeaturedMore = `/video/getExclusiveFeaturedMore`,
  /** 拉取专享-VIP会员和钻石 两个tab的的视频列表 */
  getAllExclusiveVideo = `/video/getAllExclusiveVideo`,
}

const listKey = 'data'
const manual = true
const pageSize = 10
const page = 1
const lastId = 0
/**
 * @description: 拉取专享-VIP会员和钻石 两个tab的模块视频
 * @param {1} type 1:VIP, 2:钻石
 * @return {*}
 */
export const useFetchExclusiveFeaturedVideo = (type: 1 | 2) =>
  useRequest(
    defHttp.get<{
      domain: string
      shortVideos: VideoType[]
      longVideos: VideoType[]
    }>({
      url: Api.getExclusiveFeaturedVideo,
      params: { type },
    }),
    {
      formatResult({ domain, shortVideos, longVideos }) {
        return {
          domain,
          shortVideos: splicingDomainByArray(domain, shortVideos),
          longVideos: splicingDomainByArray(domain, longVideos),
        }
      },
    }
  )

/**
 * @description: 换一换
 * @param {*}
 * @return {*}
 */
export const useFetchChangeExclusiveFeaturedVideo = (params: {
  /** 类型：1-vip长视频, 2-vip短视频，3-钻石长视频，4-钻石短视频 */
  type: 1 | 2 | 3 | 4
  /** 最后一条视频ID */
  lastId: number
}) =>
  useRequest(
    defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.changeExclusiveFeaturedVideo,
      params,
    }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

/**
 * @description: 专享, 更多视频
 * @param {1} type ：1-vip长视频, 2-vip短视频，3-钻石长视频，4-钻石短视频
 * @return {*}
 */
export const useExclusiveFeaturedMore = (type: 1 | 2 | 3 | 4) => {
  const fetchParams = reactive({
    page,
    pageSize,
    type,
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
      url: Api.exclusiveFeaturedMore,
      params: fetchParams,
    })
  }
  return useLoadMore(fetch, {
    manual,
    listKey,
    isNoMore(r) {
      return r ? r.data.length < pageSize : true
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
 * @description: 拉取专享-VIP会员和钻石 两个tab的的视频列表
 * @param {1} type
 * @return {*}
 */
export const useFetchAllExclusiveVideo = (type: 1 | 2) => {
  const fetchParams = reactive({
    page,
    pageSize,
    type,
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
      url: Api.getAllExclusiveVideo,
      params: fetchParams,
    })
  }
  return useLoadMore(fetch, {
    listKey,
    isNoMore(r) {
      return r ? r.data.length < pageSize : true
    },
    formatResult({ domain, data }) {
      return {
        domain,
        data: splicingDomainByArray(domain, data),
      }
    },
  })
}
