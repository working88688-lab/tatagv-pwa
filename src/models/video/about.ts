/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/models/video/about.ts
 * @Date: 2021-12-06 16:46:38
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-01-03 20:54:18
 * @Description:
 */
// import { VideoType } from './index'
/** 播放页相关视频(随机返回列表) */
export interface VideoRelatedRandomType {
  ch: boolean
  coverImg: string[]
  fakeWatchNum: number
  newMark: boolean
  playTime: number
  score: number
  selfMade: boolean
  size: number
  subtitle: string
  title: string
  videoId: number
  videoType: number
  hd: boolean
}
