/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/models/video/index.ts
 * @Date: 2021-09-10 20:35:44
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-09 10:06:52
 * @Description:
 */
import { VideoPayTypeEnum, VideoMarkEnum } from '/@/enums/videoEnum'
import { StudioTypeEnum } from '/@/enums/studioTypeEnum'

export interface Actor {
  actorName: string
  logo: string
  showLog: boolean
  studioId: number
}

/**
 * @description:基本视频类型
 */
export interface VideoType {
  attention: boolean
  canWatch: boolean
  checkSum: string
  collectionCoverImg: string
  collectionName: string
  collectionVideoNum: number
  commentNum: number
  coverImg: string[]
  createdAt: string
  fakeFavorites: number
  fakeLikes: number
  fakeScoreNum: number
  fakeShareNum: number
  fakeWatchNum: number
  featuredOrFans: number
  height: number
  isFavorite: boolean
  isLike: boolean
  logo: string
  nickName: string
  playPath: string
  playTime: number
  price: number
  reasonType: number
  score: number
  size: number
  subtitle: string
  tagTitles: string[]
  title: string
  userId: number
  verticalImg: string[]
  videoId: number
  videoMark: number
  videoSerialIds: number[]
  /** 0-普通视频,1-VIP视频, 2-付费视频 */
  videoType: number
  videoUrl: string
  width: number
  previewUrl: string
  /* 视频状态:1-审核中 2-审核通过 3-审核失败或不通过*/
  videoStatus: number
  /// 审核不通过原因
  notPass: string

  editing: boolean
  selected: boolean
  blogger: boolean
}

export interface VideoDetailType extends VideoType {
  /** 是否可观看 */
  canWatch: boolean
}

/** 视频剧集 */

export interface VideoSerialType {
  coverImg: string
  name: string
  serialId: number
  serialOrder: number
  videoId: number
  videoIds: number[]
}

export interface PhotoType {
  imgUrl: string
  portrayPicId: number
  userId: number
}

export interface BloggerType {
  logo: string
  nickName: string
  userId: number
}

/** 发片用户type */
export interface PushVideoUserType {
  createdAt: string
  id: string
  logo: string
  nickName: string
  updatedAt: string
  userId: number
}

/** 视频标签type */
export interface VideoTagType {
  createdAt: string
  parentId: number
  sortNum: number
  tagsId: number
  tagsList?: VideoTagType[]
  tagsTitle: string
  updatedAt: string
}
export interface TagType {
  createdAt: string
  id: string
  mark: number
  parentId: number
  sortNum: number
  status: boolean
  tagsId: number
  tagsTitle: string
  updatedAt: string
  videoNum: number
}

export interface ParentTagType {
  createdAt: string
  parentId: number
  sortNum: number
  tagsId: number
  tagsList?: TagType[]
  tagsTitle: string
  updatedAt: string
}
