/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/community.ts
 * @Date: 2021-12-06 16:27:20
 * @LastEditors: lichunfeng
 * @LastEditTime: 2022-03-15 20:08:33
 * @Description:
 */
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 动态评论列表 */
  commentList = '/community/dynamic/commentList',
  /** 动态添加评论 */
  saveComment = '/community/dynamic/saveComment',
  /** 动态评论点赞 */
  saveCommentLike = '/community/dynamic/comment/saveLike',
  /** 动态取消评论点赞 */
  unLikeComment = '/community/dynamic/comment/unLike',

  /** 视频评论列表 */
  videoCommentList = '/video/commentList',
  /** 视频添加评论 */
  videoSaveComment = '/video/saveComment',
  /** 视频评论点赞 */
  videoSaveCommentLike = '/video/comment/saveLike',
  /** 视频取消评论点赞 */
  videoUnLikeComment = '/video/comment/unLike',
}

/**
 * @description: 评论列表
 */
export function commentList(params: {
  dynamicId: number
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
 * @description: 视频评论列表
 */
export function videoCommentList(params: {
  videoId: number
  page: number
  pageSize: number
  parentId?: number
}) {
  return defHttp.get({
    url: Api.videoCommentList,
    params,
  })
}

/**
 * @description: 视频添加评论
 */
export function videoSaveComment(params: {
  videoId: number
  content: string
  parentId?: number
  topId?: number
}) {
  return defHttp.post({
    url: Api.videoSaveComment,
    params,
  })
}

/**
 * @description: 视频评论点赞
 */
export function videoSaveCommentLike(params: { commentId: number }) {
  return defHttp.post({
    url: Api.videoSaveCommentLike,
    params,
  })
}

/**
 * @description: 视频取消评论点赞
 */
export function videoUnLikeComment(params: { commentId: number }) {
  return defHttp.post({
    url: Api.videoUnLikeComment,
    params,
  })
}
