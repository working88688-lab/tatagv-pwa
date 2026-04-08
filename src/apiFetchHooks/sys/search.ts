/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/apiFetchHooks/sys/search.ts
 * @Date: 2021-11-08 15:15:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-15 11:55:39
 * @Description:
 */

import { defHttp } from '/@/utils/http/axios'

import { useLoadMore } from 'vue-request'

import { splicingDomainByArray } from '/@/utils'
import { VideoSerialType, VideoType } from '/@/models/video'

enum Api {
  /** 关键词搜索 */
  keyworkSearch = `/search/keyWord`,
  /** 演员视频列表 */
  actorVideos = `/video/getActorsVideos`,
  /** 演员剧集 */
  actores = `/videoSerial/getByActorName`,
}

const manual = true

/** 演员视频列表 */
export const useFetchActorVideos = ({
  actorName,
  categoryType,
}: {
  actorName: string

  categoryType?: number
}) => {
  const fetchParams = {
    actorName,
    pageSize: 20,
    page: 1,
    categoryType,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.actorVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : true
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

/** 视频剧集列表 */
export const useFetchActorEps = ({ actorName }: { actorName: string }) => {
  const fetchParams = {
    actorName,
    pageSize: 20,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: VideoSerialType[]
    }
    dataList: VideoSerialType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: VideoSerialType[]
    }>({
      url: Api.actores,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : true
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
