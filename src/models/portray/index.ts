/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/models/portray/index.ts
 * @Date: 2023-03-02 17:34:26
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-08 20:28:14
 * @Description:
 */
/** 写真分类 */
export interface PortrayClassifyType {
  /** 分裂ID */
  classId: number
  /** 分类标题 */
  title: string
}

/** 写真 */
export interface ProtrayBaseType {
  /** 封面 */
  coverImg: string
  /** 图片数量 */
  imgNum: number
  /** 0-免费, 1-VIP, 2-付费 */
  picType: number
  /** ID */
  portrayPicId: number
  /** 价格 */
  price: number
  /** 标题 */
  title: string
}

/** 写真详情 */
export interface ProtrayDetailType {
  /** 是否关注该模特 */
  attention: boolean
  /** 是否收藏该写真 */
  favorite: boolean
  /** 图片列表 */
  imgList: string[]
  /** 图片数量 */
  imgNum: number
  /** 所属模特ID */
  modelId: number
  /** 所属模特LOGO */
  modelLogo: string
  /** 所属模特名称 */
  modelName: string
  /** 写真ID */
  portrayPicId: number
  /** 标题 */
  title: string
  /** 0-免费, 1-VIP, 2-付费 */
  picType: number
  /** 是否已购买 */
  bought: boolean
  /** 金币价格 */
  price: number
}
