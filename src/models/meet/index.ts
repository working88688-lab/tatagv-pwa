/*
 * @Author: zi_qi
 * @Date: 2022-03-02 10:37:17
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 19:20:46
 * @Description:
 */

/** 外围-楼凤-裸聊ITEM */
export interface MeetuserType {
  brokerId: number
  cityName: string
  createdAt: string
  info: string
  logo: string
  meetType: number
  meetUserId: number
  nickName: string
  nightPrice: number
  price: number
  priceDel: string
  serviceTags: string[]
  updatedAt: string
  videoCert: boolean
}

export interface BrokerUserDto {
  benefit: number
  brokerId: number
  isOfficial: boolean
  logo: string
  nickName: string
  releaseNum: number
  serviceAddress: string[]
}

/** 外围-楼凤-裸聊用户详情 */

export interface MeetuserInfo {
  address: string
  age: number
  bgImgs: CERTVideo[]
  brokerId: number
  bu: number
  bust: string
  certVideo: CERTVideo
  cityName: string
  contactDtl: string
  createdAt: string
  domain: string
  figure: string[]
  freeNum: number
  heightNum: number
  info: string
  isAttention: boolean
  isBuyMeetCard: boolean
  isUnlock: boolean
  lockNum: number
  logo: string
  mediaDomain: string
  meetType: number
  meetUserId: number
  monthPrice: number
  nickName: string
  nightPrice: number
  price: number
  provinceName: string
  serviceTags: string[]
  serviceTime: string
  unlockGold: number
  videoCert: boolean
}

export interface CERTVideo {
  coverImg: string[]
  fileId: string
  playTime: number
  size: number
  type: number
  url: string
}
