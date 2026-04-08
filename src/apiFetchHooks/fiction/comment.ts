/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/fiction/comment.ts
 * @Date: 2021-10-20 22:55:56
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-08 17:02:02
 * @Description:
 */

import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { FictionCommentType } from '/@/models/fiction/comment'
import { splicingDomainByArray } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'

/**
 * @description: 所有api接口
 * @enum
 * @property {string} Api.fictionCommentList 获取小说评论列表
 *
 */
enum Api {
  /** 获取小说评论列表 */
  fictionCommentList = `/fiction/comment/list`,
  /** 发表评论 */
  fictionCommentSave = '/fiction/save/comment',
  /** 点赞 */
  fictionSaveLike = '/fiction/comment/save/like',
  /** 取消点赞 */
  fictionUnLike = '/fiction/comment/un/like',
}

const pageSize = 30
const page = 1
const listKey = 'data'
const manual = true

interface FetchfictionCommentListResponse {
  domain: string
  data: FictionCommentType[]
}
/**
 * @description:获取小说评论列表
 */
export const useFetchfictionCommentList = ({
  chapterId,
  fictionId,
}: {
  /** 小说章节id */
  chapterId: number
  /** 小说id */
  fictionId: number
}) => {
  const fetchParams = reactive({
    chapterId,
    fictionId,
    page,
  })

  const fetch = (returnData?: {
    data: FetchfictionCommentListResponse
    dataList: FetchfictionCommentListResponse['data']
  }) => {
    if (returnData?.data?.data?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<FetchfictionCommentListResponse>({
      url: Api.fictionCommentList,
      params: {
        ...fetchParams,
        pageSize,
      },
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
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

/**
 * @description: 发表评论
 * @param {*}
 * @return {*}
 */
export const useFetchFictionCommentSave = () =>
  useRequest(
    (params: {
      /** 回复用户id */
      backUserId: number
      /** 小说章节id */
      chapterId: number
      /** 评论内容 */
      content: string
      /** 小说id */
      fictionId: number
      /** 父级评论id */
      parentId?: number
    }) =>
      defHttp.post<FictionCommentType>({
        url: Api.fictionCommentSave,
        params,
      }),
    { manual }
  )

/**
 * @description: 点赞
 * @param {*}
 * @return {*}
 */
export const useFetchFictionSaveLike = (params: { id: string }) =>
  useRequest(() =>
    defHttp.post({
      url: Api.fictionSaveLike,
      params,
    })
  )

/**
 * @description: 取消点赞
 * @param {*}
 * @return {*}
 */
export const useFetchFictionUnLike = (params: { id: string }) =>
  useRequest(() =>
    defHttp.post({
      url: Api.fictionUnLike,
      params,
    })
  )
