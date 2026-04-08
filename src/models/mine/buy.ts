/*
 * @Author: zi_qi
 * @Date: 2022-03-09 15:49:28
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-09 15:50:55
 * @Description:
 */
/** 动态 */
export interface CommunityType {
  cityName: string
  commentNum: number
  content: string
  coteries: Cotery[]
  createdAt: string
  dynamicId: number
  dynamicImg: string[]
  dynamicType: number
  fakeLikes: number
  gender: number
  gold: number
  imgHeight: number
  imgWidth: number
  isAttention: boolean
  isLike: boolean
  isUnlock: boolean
  isUpUser: boolean
  logo: string
  nickName: string
  notPass: string
  status: number
  topSortNum: number
  userId: number
  video: Video
  vipType: number
}

export interface Cotery {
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
