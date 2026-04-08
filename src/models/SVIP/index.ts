/*
 * @Author: ZhangXin
 * @Date: 2022-07-05 19:54:29
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-20 20:46:31
 * @FilePath: /occident_app/src/models/SVIP/index.ts
 * @Description:
 */

/**
 * @description: 外围妹子类型
 */
export interface ModelType {
  /** 所属城市 */
  cityName: string
  /** 详情简介 */
  info: string
  /** 头像 */
  logo: string
  /** 楼凤类型：1-外围 2-楼凤 3-裸聊 */
  meetType: number
  /** 楼凤用户id。唯一 */
  meetUserId: number
  /** 用户昵称（标题） */
  nickName: string
  videoCert: boolean
  certVideo: {
    playTime: number
    url: string
  }
  serviceTags: string[]
  price: number
}
