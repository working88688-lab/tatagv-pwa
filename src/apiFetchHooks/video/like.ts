/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/apiFetchHooks/video/like.ts
 * @Date: 2021-09-30 15:32:15
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-15 16:44:08
 * @Description:
 */

import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import type { VideoType } from '/@/models/video'
import { splicingDomainByArray } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 收藏视频 */
  favorites = `/video/favoritesVideo`,
  /** 取消收藏 */
  removeFavorites = `/video/cancelVideoFavorites`,
  /** 获取收藏记录 */
  likes = '/video/userFavorites',
  /** 点赞   */
  likeeee = '/video/likeVideo',
  /** 取消点赞    */
  removeLike = '/video/cancelVideoLike',
}

const listKey = 'data'
const manual = true
const pageSize = 10
const page = 1
const lastId = 0

/**
 * @description:收藏视频
 */
export const useFetchFavoritesVideo = () =>
  useRequest(
    (params: { videoId: number }) =>
      defHttp.post({
        url: Api.favorites,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 取消收藏
 */
export const useFetchCancelFavoritesVideo = () =>
  useRequest(
    (params: { videoIds: number[] }) =>
      defHttp.post({
        url: Api.removeFavorites,
        params,
      }),
    { manual }
  )

/**
 * @description:点赞视频
 */
export const useFetchLikeVideo = () =>
  useRequest(
    (params: { videoId: number }) =>
      defHttp.post({
        url: Api.likeeee,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 取消点赞
 */
export const useFetchCancelLikeVideo = () =>
  useRequest(
    (params: { videoIds: number[] }) =>
      defHttp.post({
        url: Api.removeLike,
        params,
      }),
    { manual }
  )

/** 用户收藏列表接口返回数据 */
export interface UserLikesResponse {
  /** 图片域名 */
  domain: string
  /** 视频数据 */
  list: VideoType[]
  /** 总数 */
  total: number
}

/**
 * @description: 获取用户收藏视频列表
 * @param {number} userId
 * @return {*}
 */
export const useFetchUserLikes = (userId: number) => {
  const fetchParams = reactive({
    page,
    pageSize,
    userId,
  })

  const fetch = (returnData?: { data: UserLikesResponse; dataList: UserLikesResponse['list'] }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }

    return defHttp.get<UserLikesResponse>({
      url: Api.likes,
      params: fetchParams,
    })
  }
  return useLoadMore(fetch, {
    isNoMore: (r) => {
      return r ? r.list.length < pageSize : false
    },
    formatResult: ({ domain, list, total }) => ({
      domain,
      total,
      list: splicingDomainByArray(domain, list),
    }),
  })
}
