/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/community.ts
 * @Date: 2021-12-06 16:27:20
 * @LastEditors: lichunfeng
 * @LastEditTime: 2022-01-10 22:18:45
 * @Description:
 */
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 评论列表 */
  commentList = '/video/commentList',
  /** 添加评论 */
  saveComment = '/video/saveComment',
  /** 评论点赞 */
  saveCommentLike = '/video/comment/saveLike',
  /** 取消评论点赞 */
  unLikeComment = '/video/comment/unLike',
}

/**
 * @description: 评论列表
 */
export function commentList(params: {
  videoId: number
  page: number
  pageSize: number
  parentId?: number
}) {
  return defHttp.get({
    url: Api.commentList,
    params,
  })
}

/**
 * @description: 添加评论
 */
export function saveComment(params: {
  videoId: number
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
