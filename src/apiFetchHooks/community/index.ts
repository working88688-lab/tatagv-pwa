/*
 * @Author: lichunfeng
 * @Date: 2021-11-15 21:19:05
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-22 14:20:57
 * @Description:
 */

import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import type { GetDynamicParams } from '/@/models/sys/square'

import { useLoadMore, useRequest } from 'vue-request'
import { defHttp } from '/@/utils/http/axios'
import { reactive, computed } from 'vue'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { DynamicAdType, DynamicListItem, CommentItem } from '/@/models/community'
import { appStore } from '/@/store/modules/app'

enum Api {
  /** 动态列表 */
  dynamicList = '/community/dynamic/list',
  /** 个人动态列表 */
  personDynamicList = '/community/dynamic/person/list',
  /** 动态详情 */
  dynamicDetail = '/community/dynamic/dynamicInfo',
  /** 点赞动态 */
  like = '/community/dynamic/like',
  /** 取消点赞动态 */
  unlike = '/community/dynamic/unLike',
  /** 发布广告配置 */
  dynamicAdList = '/community/dynamic/ad/list',

  /** 评论列表 */
  commentList = '/community/dynamic/commentList',
  /** 添加评论 */
  saveComment = '/community/dynamic/saveComment',
  /** 评论回复 */
  saveCommentReply = '/meet/bar/dynamic/saveCommentReply',
  /** 评论点赞 */
  saveCommentLike = '/community/dynamic/comment/saveLike',
  /** 取消评论点赞 */
  unLikeComment = '/community/dynamic/comment/unLike',
  /** 发布动态 */
  releaseDynamic = '/community/dynamic/release',

  /** 关注/取消关注用户 */
  useAttention = '/blogger/attention',
  /** 点赞的动态列表 */
  likeDynamicsList = '/community/dynamic/userLike',
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 获取动态列表
 */

export const getDynamicList = (params: { id?: string }) => {
  const fetchParams = reactive({
    page,
    pageSize,
    id: params.id,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: DynamicListItem[]
    }
    dataList: DynamicListItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: DynamicListItem[]
    }>({
      url: Api.dynamicList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data?.length < pageSize : false
      },
      formatResult(data) {
        return data
      },
    }),
  }
}

/**
 * @description: 获取点赞动态列表
 */

export const getLikeDynamicList = () => {
  const fetchParams = reactive({
    page,
    pageSize,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: DynamicListItem[]
    }
    dataList: DynamicListItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: DynamicListItem[]
    }>({
      url: Api.likeDynamicsList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data?.length < pageSize : false
      },
      formatResult(data) {
        return data
      },
    }),
  }
}

/**
 * @description: 获取广告配置列表
 */

export const getAdTypeList = () =>
  useRequest(() =>
    defHttp.get<{
      domain: string
      data: DynamicAdType[]
    }>({
      url: Api.dynamicAdList,
    })
  )

/**
 * @description: 获取动态列表
 */

export const getPersonDynamicList = (params: { userId?: number }) => {
  const fetchParams = reactive({
    page,
    pageSize,
    userId: params.userId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: DynamicListItem[]
    }
    dataList: DynamicListItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: DynamicListItem[]
    }>({
      url: Api.personDynamicList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data?.length < pageSize : false
      },
      formatResult(data) {
        return data
      },
    }),
  }
}

/**
 * @description: 获取动态详情
 */
export function getDynamicDetail(
  params: { dynamicId: number },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.get(
    {
      url: Api.dynamicDetail,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 点赞动态
 */
export function setDynamicLike(params: { dynamicId: number }) {
  return defHttp.post({
    url: Api.like,
    params,
  })
}

/**
 * @description: 取消点赞动态
 */
export function setDynamicUnlike(params: { dynamicId: number }) {
  return defHttp.post({
    url: Api.unlike,
    params,
  })
}

/**
 * @description: 关注/取消关注用户
 */
export function useAttention(params: { toUserId: number; attention: boolean }) {
  return defHttp.post({
    url: Api.useAttention,
    params,
  })
}

/**
 * @description: 评论列表
 */
export function commentList(
  params: { dynamicId: number; parentId?: number; page: number; pageSize: number },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.get(
    {
      url: Api.commentList,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 添加评论
 */
export function saveComment(params: {
  dynamicId: number
  content: string
  parentId?: number
  topId?: number
}) {
  return defHttp.post({
    url: Api.saveComment,
    params,
  })
}

/**
 * @description: 评论回复
 */
export function saveCommentReply(params: {
  dynamicId: number
  content: string
  parentId: number
  replyUserId: number
  replyUserNickName: string
}) {
  return defHttp.post({
    url: Api.saveCommentReply,
    params,
  })
}

/**
 * @description: 评论点赞
 */
export function saveCommentLike(params: { commentId: number }) {
  return defHttp.post({
    url: Api.saveCommentLike,
    params,
  })
}

/**
 * @description: 取消评论点赞
 */
export function unLikeComment(params: { commentId: number }) {
  return defHttp.post({
    url: Api.unLikeComment,
    params,
  })
}

/**
 * @description: 发布动态
 */
export function releaseDynamic(params: {
  content: string
  dynamicImg?: Array<any>
  video?: any
  cityName?: string
  adConfigId?: string
  dynamicType?: number
}) {
  return defHttp.post({
    url: Api.releaseDynamic,
    params,
  })
}
