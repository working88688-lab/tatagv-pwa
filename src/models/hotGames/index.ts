/*
 * @Author: ZhangXin
 * @Date: 2022-03-14 11:20:50
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 14:40:43
 * @FilePath: /bls/src/models/choice/adultGames.ts
 * @Description:
 */

import { HotGamesHostTypeEnum } from '/@/enums/hotGamesHostTypeEnum'

/**
 * @description: 热门游戏类型
 */
export interface HotGameType {
  /** 封面图 */
  coverPicture: string
  /** android游戏下载链接 */
  downUrl: string
  /** 所属游戏专辑(合集)Id */
  gameCollectionIds: number[]
  /** 游戏ID */
  gameId: number
  /** 游戏名称 */
  gameName: string
  /** 主机类型 (0-Android_Pc; 1-Android; 2-pc) */
  hostType: HotGamesHostTypeEnum.ALL | HotGamesHostTypeEnum.ANDROID | HotGamesHostTypeEnum.PC
  /** PC下载链接 */
  pcDownUrl: string
  /** 钻石单价 */
  priceGold: number
  /** 标签 */
  tag: string
  /** 购买人数 */
  buyNum: number
  /** 游戏版本 */
  gameVersion: string
  /** 游戏简介 */
  gameIntroduction: string
  /** 游戏宣传截图 */
  publicityList: string[]
}
