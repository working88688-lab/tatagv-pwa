/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/models/video/play.ts
 * @Date: 2021-09-22 16:24:03
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 17:12:37
 * @Description:
 */

import type { VideoType } from './index'

import { ReasonTypeEnum } from '/@/enums/videoEnum'

/**
 * @description: 播放页 基本数据
 */
export interface VideoDetailType extends VideoType {
  /** 是否可以观看 */
  canWatch: boolean
  /** 头像域名 */
  imgDomain: string
  /** 高 */
  height: number
  /** m3u8 完整路径 */
  playPath: string
  /** 不能关于原因 1-无次数 2-需要付费 3-需要vip 4-订阅 5-人人影院 */
  reasonType:
    | ReasonTypeEnum.无次数
    | ReasonTypeEnum.需要付费
    | ReasonTypeEnum.需要vip
    | ReasonTypeEnum.订阅
    | ReasonTypeEnum.人人影院
    | ReasonTypeEnum.年卡vip
  /** 预览视频地址 */
  previewUrl: string
  /** isFavorite 是否收藏 */
  isFavorite: boolean
  /** 是否点赞 */
  isLike: boolean
  /** 是否关注博主 */
  attention: boolean
  /** 所属合集名称 */
  collectionName: string
  /** 是否精选 */
  featured: boolean
  blogger: { logo: string; nickName: string; userId: number; attention: boolean }
}

export interface VideoCanwatchType {
  canWatch: boolean
  playPath: string
  previewUrl: string
  reasonType: number
  videoUrl: string
}
