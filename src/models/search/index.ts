/*
 * @Author: ZhangXin
 * @Date: 2022-03-14 11:20:50
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-22 11:30:55
 * @FilePath: /occident_app/src/models/search/index.ts
 * @Description:
 */

import { StudioTypeEnum } from '/@/enums/studioTypeEnum'

/**
 * @description: 热门游戏类型
 */
export interface StudioType {
  /** 伪造被观看次数 */
  fakeWatchNum: number
  /** 简介 */
  info: string
  /** 头像 */
  logo: string
  /** 名字 */
  name: string
  /** 最新作品数 */
  newWorkNum: number
  /** 工作室/女优/男优id */
  studioId: number
  /** 类型 1-工作室 2-女优 3-男优 */
  studioType: StudioTypeEnum.STUDIO | StudioTypeEnum.ACTRESS | StudioTypeEnum.ACTOR
  /** 视频数*/
  videoNum: number
}

/**
 * @description: 热词类型
 */
export interface SearchHotWordType {
  /** 热词名称 */
  hotTitle: string
}
