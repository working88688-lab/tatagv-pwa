/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/models/fiction/comment.ts
 * @Date: 2021-10-21 17:59:32
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-05 17:27:25
 * @Description:
 */
/** 小说?? */
export interface FictionCommentType {
  /** backUserId */
  backUserId: number
  /** 小说章节id */
  chapterId: number
  /** 评论层级 */
  commentLevel: number
  /** 内容 */
  content: string
  /** 小说id */
  fictionId: number
  /** 禁用状态 true：禁用 false：未禁用 */
  forbiddenState: boolean
  /** 用户等级 */
  level: number
  /** 点赞数 */
  likeNum: number
  /** 点赞用户id列表 */
  likeUserIds: number[]
  /** 父级评论id */
  parentId: string
  /** 评论回复列表 */
  reply?: FictionCommentType[]
  /** 评论回复数 */
  replyNum: number
  /** 回复人头像 */
  replyUserLogo: string
  /** 回复人名称 */
  replyUserNickName: string
  /** 评论人id */
  userId: number
  /** 评论人头像 */
  userLogo: string
  /** 评论人名称 */
  userNickName: string
  id: string
  updatedAt: string
  createdAt: string
}
