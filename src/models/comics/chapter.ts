/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/models/comics/chapter.ts
 * @Date: 2021-11-29 20:57:49
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-21 19:46:36
 * @Description:
 */
/**
 * @description: 漫画章节
 */
export interface ComicsChapterType {
  /** 章节ID */
  chapterId: number
  /** 章节剧集（第几集） */
  chapterNum: number
  /** 章节标题 */
  chapterTitle: string
  /** 漫画id */
  comicsId: number
  /** 封面 */
  coverImg: string
  /** 伪造被观看次数 */
  fakeWatchTimes: number
  /** 创建时间 */
  createdAt: string
  /** 能否查看 */
  canWatch: boolean
  /** 图片域名 */
  domain: string
  /** 图片列表 */
  imgList: string[]
  /** 章节简介 */
  info: string
  /** 不能关于原因 1-无次数 2-需要付费 3-需要vip */
  reasonType: number
  /** 创建时间 */
  updatedAt: string
  /** 用户id */
  userId: number
  /** 已读 */
  watched: boolean
}
