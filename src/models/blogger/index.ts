/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/models/blogger/index.ts
 * @Date: 2022-03-08 22:26:09
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-06-06 14:13:28
 * @Description:
 */
import type { VideoType } from '/@/models/video'
export interface SearchBloggerType {
  /** 是否关注 */
  isAttention: boolean
  /** 头像 */
  logo: string
  /** UP主名称 */
  nickName: string
  /** UP主id */
  userId: number
  /** 作品数 */
  workNum: number
}

/**
 * @description:  热门博主
 */
export interface HotBloggerType extends Pick<SearchBloggerType, 'nickName' | 'logo' | 'userId'> {
  /** 作品数 */
  videoWorkNum: number
}

/**
 * @description: 精选博主
 */
export interface SelectionBloggerType
  extends Pick<SearchBloggerType, 'isAttention' | 'nickName' | 'logo' | 'userId'> {
  /** 作品数 */
  videoWorkNum: number
  /** 个人签名 */
  personSign: string
  /** 作品列表 */
  videos: VideoType[]
}

/**
 * @description: 博主合集
 * @param {*}
 * @return {*}
 */
export interface BloggerCollectionType {
  /** 合集封面 */
  collectionCoverImg: string
  /** 合集id */
  collectionId: number
  /** 合集名称 */
  collectionName: string
  /** 所属用户id */
  userId: number
  /** 合集视频数 */
  videoNum: number
}
