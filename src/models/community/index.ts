/*
 * @Author: lichunfeng
 * @Date: 2023-02-17 19:55:10
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-18 10:09:25
 * @Description:
 */
/** 动态圈子 */
export interface DynamicAdType {
  adDay: number
  createdAt: string
  goldPrice: number
  id: string
  updatedAt: string
}

/** 动态列表元素 / 动态详情 */
export interface DynamicListItem {
  avatarFrame: string
  blogger: boolean
  cityName: string
  commentNum: number
  content: string
  createdAt: string
  dynamicId: number
  dynamicImg: string[]
  dynamicType: number
  fakeLikes: number
  fakeWatchTimes: number
  gender: number
  imgHeight: number
  imgWidth: number
  isAttention: boolean
  isLike: boolean
  jumpType: number
  jumpUrl: string
  logo: string
  nickName: string
  notPass: string
  status: number
  studioId: number
  studioType: number
  topDynamic: boolean
  topic: Topic
  userId: number
  video: Video
  vipType: number
}

export interface Topic {
  id: string
  name: string
}

export interface Video {
  checkSum: string
  coverImg: string[]
  height: number
  id: string
  playTime: number
  size: number
  videoUrl: string
  width: number
}

/** 动态评论列表元素 */

export interface CommentItem {
  beUserId: number
  beUserName: string
  commentId: number
  content: string
  createdAt: string
  fakeLikes: number
  isLike: boolean
  logo: string
  nickName: string
  parentId: number
  pushId: number
  replyNum: number
  type: number
  userId: number
  vipType: number
  reply?: any[]
}
