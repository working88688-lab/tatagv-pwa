/*
 * @Author: zi_qi
 * @Date: 2022-06-22 19:45:55
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-08 20:35:30
 * @Description:
 */

import { VideoType } from '../video'

/** 工作室、女优、男优 */
export interface StudioType {
  fakeWatchNum: number
  info: string
  logo: string
  name: string
  newWorkNum: number
  sortNum: number
  studioId: number
  videoNum: number
  video: VideoType[]
}

/** 工作室分类 */
export interface StudioClassType {
  classifyId: number
  classifyName: string
  studios: StudioType[]
}

/** 筛选提交参数 */
export interface ActressFilterParams {
  chestShape?: boolean
  classifyId?: number
  cup?: string
  hairColor?: string
  maxAge?: string
  minAge?: string
  piercing?: boolean
  tattoo?: boolean
  zoneType?: number
  studioType: number
}
