/*
 * @Author: ZhangXin
 * @Date: 2022-07-04 16:25:49
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-28 09:24:33
 * @FilePath: /new_zy_app/src/apiFetchHooks/SVIP/index.ts
 * @Description:
 */

import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { VideoType } from '/@/models/video'
import { MeetuserType } from '/@/models/meet'

enum API {
  /** 获取SVIP模块热销排行榜视频列表 */
  getSVIPSellWellLeaderboardVideoList = '/video/leaderboard/getCategoryTypeVideoInTheLeaderboard',
  /** 获取SVIP模块楼凤列表 */
  getSVIPModelList = '/meet/user/list',
  /** 购买预约过的裸聊列表 */
  boughtNakedGilrsList = '/user/meet/reservationRecordList',
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 获取搜索模块历史记录热门推荐视频列表
 * @param {categoryType} 类别：1-电影 2-电视剧 3-动画 4-VR 5-推荐
 * @param {r18} 是否18禁
 * @return {*}
 */
export const fetchSVIPSellWellLeaderboardVideoList = (categoryType: number, r18: boolean) =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: VideoType[] }>({
        url: API.getSVIPSellWellLeaderboardVideoList,
        params: {
          categoryType,
          r18,
        },
      }),
    {
      listKey,
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }
  )

/** 
 @description: 获取SVIP模块楼凤列表
 * @param {searchWord} 关键词
 * @param {categoryType} 类别：1-电影 2-电视剧 3-动画 4-VR 5-推荐
 * @return {*}
 */

export const fetchMeetModelList = (meetType: number) => {
  const fetchParams = reactive({
    pageSize: 9,
    page: 1,
    meetType, // 楼凤类型：1-外围 2-楼凤 3-裸聊
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: MeetuserType[]
      mediaDomain: string
    }
    dataList: MeetuserType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: MeetuserType[]
      mediaDomain: string
    }>({
      url: API.getSVIPModelList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data, mediaDomain }) {
        return {
          domain,
          mediaDomain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/** 
 @description: 预约裸聊列表
 * @param // 订单状态：0-已下单 1-已完成
 * @return {*}
 */

export const boughtNakedGilrsListReq = (status: number) => {
  const fetchParams = reactive({
    pageSize,
    page: 1,
    status, // 订单状态：0-已下单 1-已完成
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: MeetuserType[]
      mediaDomain: string
    }
    dataList: MeetuserType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: MeetuserType[]
      mediaDomain: string
    }>({
      url: API.boughtNakedGilrsList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data, mediaDomain }) {
        return {
          domain,
          mediaDomain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}
