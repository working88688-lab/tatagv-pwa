/*
 * @Author: zi_qi
 * @Date: 2022-03-07 10:27:59
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-07 15:07:29
 * @Description:
 */

/** 漫画评论 */

export interface CommicsComType {
  beUserId: number
  beUserName: string
  comicsId: number
  commentId: number
  content: string
  createdAt: string
  fakeLikes: number
  isLike: boolean
  logo: string
  nickName: string
  parentId: number
  replyNum: number
  type: number
  userId: number
  vipType: number
}

/** 评论参数 */

export interface CommParams {
  comicsId: number
  content: string
  parentId?: number
  topId?: number
}
