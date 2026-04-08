/*
 * @Author: zi_qi
 * @Date: 2022-03-10 11:25:24
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-03-11 14:39:01
 * @Description:
 */

export interface CircleType {
  /** 背景图 */
  backgroundImg: string
  id: string
  /** 简介 */
  introduction: string
  /** 是否热门 */
  isHot: boolean
  /** 是否已加入 */
  isJoined: boolean
  /** 参加人数 */
  joinNum: number
  /** 圈子头像 */
  logo: string
  /** 圈子名 */
  name: string
  /** 动态数 */
  postNum: number
  /** 创建着Id */
  userId: number
}

export interface EditCircleParams {
  backgroundImg: string
  id: string
  introduction: string
  logo: string
  name: string
}
