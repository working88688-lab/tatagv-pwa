/*
 * @Author: zi_qi
 * @Date: 2022-06-20 17:40:53
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 19:49:57
 * @Description:
 */

import { number } from 'vue-types'
import { SearchBloggerType } from '/@/models/blogger'
import { VideoType } from '/@/models/video'

/** 分类 */
export interface ClassifyType {
  bloggerAble: boolean
  classifyId: number
  classifyTitle: string
  createdAt: string
  id: string
  sortNum: number
  status: boolean
  type: number
  updatedAt: string
  videoNum: number
}

/** 频道 */

export interface StationType {
  choiceList: ChoiceType[]
  coverImg: string
  info: string
  stationId: number
  stationName: string
  type: number
  videoList: VideoType[]
}

export interface ChoiceType {
  choiceId: number
  choiceTitle: string
  coverImg: string
  videoNum: number
}

export interface CollectType {
  collect: number
  collectionCoverImg: string
  collectionId: number
  collectionName: string
  createdAt: string
  isCollect: boolean
  realCollect: number
  sortNum: number
  userId: number
  videoMark: number
  videoNum: number
}
