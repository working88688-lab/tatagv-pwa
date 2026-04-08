/*
 * @Author: zi_qi
 * @Date: 2022-01-21 22:06:40
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-05-09 20:09:38
 * @Description:
 */

/** 小说分类 */
export interface NovelClass {
  classId: number
  createdAt: string
  fictionType: number
  id: string
  sortNum: number
  status: number
  tagList: TagList[]
  title: string
  updatedAt: string
}

/** 小说详情 */
export interface NovelInfo {
  coverImg: string
  fakeLikes: number
  fakeWatchTimes: number
  fictionId: number
  fictionSpace: number
  fictionTitle: string
  fictionType: number
  info: string
  tagList: TagList[]
}

export interface TagList {
  tagId: number
  title: string
}

/** 主播 */

export interface AnchoridResItem {
  able: boolean
  anchorId: number
  anchorLogo: string
  anchorName: string
  attention: boolean
  attentionNum: number
  classList: ClassList[]
  createdAt: string
  fakeWatchTimes: number
  fictionBaseList: FictionBaseList[]
  fictionIds: number[]
  id: string
  imgDomain: string
  sortNum: number
  updatedAt: string
  workNum: string
}

export interface ClassList {
  classId: number
  title: string
}

export interface FictionBaseList {
  anchor: Anchor
  authorName: string
  backImg: string
  chapters: Chapter[]
  classList: ClassList[]
  commentNum: number
  coverImg: string
  createdAt: string
  fakeLikes: number
  fakeWatchTimes: number
  fictionId: number
  fictionSpace: number
  fictionTitle: string
  fictionType: number
  income: number
  info: string
  logo: string
  nickName: string
  price: number
  purNum: number
  realLikes: number
  realWatchTimes: number
  stationList: StationList[]
  stationSort: number
  status: number
  tagList: TagList[]
  updatedAt: string
  userId: number
}

export interface Anchor {
  anchorId: number
  anchorLogo: string
  anchorName: string
}

export interface Chapter {
  chapterId: number
  chapterNum: number
  chapterTitle: string
}

export interface StationList {
  stationId: number
  stationName: string
}

export interface TagList {
  tagId: number
  title: string
}
