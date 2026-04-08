/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/apiFetchHooks/video/about.ts
 * @Date: 2021-09-21 18:05:31
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-06-30 15:03:18
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import type { VideoType } from '/@/models/video'
import { useRequest, useLoadMore } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'

enum Api {
  random = `/video/related/random`,
  /** ta的更多视频 */
  relateVideo = '/video/relateVideo',
  relateteVideoMore = '/video/relateVideoMore',
}

/**
 * @description: 播放页,TA的更多视频
 * @param {object} params
 * @return {*}
 */
export const useFetchRelateVideo = (params: { videoId: number }) =>
  useRequest(
    defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.relateVideo,
      params,
    }),
    {
      formatResult: ({ domain, data }) => splicingDomainByArray(domain, data),
    }
  )

const manual = true
/**
 * @description: 获取更多相关作品
 */
export const aboutmoreVideoReq = (videoId: number) => {
  const fetchParams = {
    page: 1,
    pageSize: 20,
    videoId: videoId,
  }
  const fetch = (returnData?: {
    data: {
      data: VideoType[]
      domain: string
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      data: VideoType[]
      domain: string
    }>({
      url: Api.relateteVideoMore,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}
