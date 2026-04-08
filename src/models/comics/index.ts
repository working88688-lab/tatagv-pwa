/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/models/comics/index.ts
 * @Date: 2021-11-29 20:30:39
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-22 15:37:52
 * @Description:
 */

import { ComicsChapterType } from './chapter'
import { ComicsifyType } from './classify'
import { ComicsTagType } from './Tag'

/** 漫画类型 */
export interface ComicsType {
  /** 作者 */
  authorName: string
  /** 背景图 */
  backImg: string
  /** 类别 */
  classList: classList[]
  /** 最新章节数 */
  chapterNewNum: number
  /** 分类 */
  classify: ComicsifyType
  /** 漫画章节集合 */
  chapterList: ComicsChapterType[]
  /** 漫画id */
  comicsId: number
  /** 标题 */
  comicsTitle: string
  /** 评论数 */
  commentNum: number
  /** 封面 */
  coverImg: string
  /** 伪造点赞次数 */
  fakeLikes: number
  /** 伪造被观看次数 */
  fakeWatchTimes: number
  /** 简介 */
  info: string
  /** 是否完结 */
  isEnd: boolean
  /** 是否点赞 */
  isLike: boolean
  /** 头像 */
  logo: string
  /** 用户昵称 */
  nickName: string
  /** 写真数量 */
  portrayNum: number
  /** 价格 */
  price: number
  /** 是否推荐 */
  recommend: boolean
  /** 频道排序字段 */
  stationSort: number
  /** 状态：0-正常 1-下架 */
  status: number
  /** 标签 */
  tagList: ComicsTagType[]
  /** 类型：1-漫画 2-写真 */
  type: number
  /** 户id */
  userId: number
  /** 图片前缀域名 */
  domain: string
  id: string
  /*** 查看条件 0-普通 1-VIP 2-付费*/
  watchCondition: number
  /** 是否购买 */
  buy: boolean
}

export interface classList {
  classId: number
  title: string
}
