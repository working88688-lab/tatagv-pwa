/*
 * @Author: ZhangXin
 * @Date: 2022-07-04 16:25:49
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-04 21:58:56
 * @FilePath: /occident_app/src/apiFetchHooks/sellWellLeaderboard/index.ts
 * @Description:
 */

import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { SellWellLeaderboardCategoryType } from '/@/models/sellWellLeaderboard'
import { VideoType } from '/@/models/video'

enum API {
  /** 获取热销排行榜模块分类列表 */
  getSellWellLeaderboardCategoryList = '/video/leaderboard/list',
  /** 根据排行榜分类ID获取热销排行榜模块视频列表 */
  getSellWellLeaderboardVideoListByLeaderboardID = '/video/leaderboard/getVideos',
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
export const fetchSellWellLeaderboardCategoryList = () =>
  useRequest(
    () =>
      defHttp.get<[SellWellLeaderboardCategoryType[]]>({
        url: API.getSellWellLeaderboardCategoryList,
      }),
    {
      listKey,
    }
  )

/** 
 @description: 获取搜索模块关键词搜索结果视频列表
 * @param {searchWord} 关键词
 * @param {categoryType} 类别：1-电影 2-电视剧 3-动画 4-VR 5-推荐
 * @return {*}
 */

export const fetchSellWellLeaderboardVideoListByLeaderboardID = (
  categoryType: number,
  leaderboardId: number
) => {
  const fetchParams = reactive({
    pageSize,
    page: 1,
    categoryType,
    leaderboardId,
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
      url: API.getSellWellLeaderboardVideoListByLeaderboardID,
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
