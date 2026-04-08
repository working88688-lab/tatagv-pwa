/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/models/sys/userModel.ts
 * @Date: 2021-09-08 22:38:00
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-08-30 20:12:07
 * @Description:
 */
import { UserVipStatus, UserCinemaVIPStatus } from '/@/enums/roleEnum'

/**
 * @description: H5 默认注册
 */
interface BaseH5RegisterParams {
  /** 渠道包 专用渠道号 */
  chCode: string
  /** 剪贴板的码 {p:xxx} or {ch:xxx} */
  code: string
  /** 设备id */
  deviceId: string
}
/**
 * @description: H5 默认注册
 */
export type H5RegisterParams =
  | BaseH5RegisterParams
  | Pick<BaseH5RegisterParams, 'chCode' | 'deviceId'>
  | Pick<BaseH5RegisterParams, 'code' | 'deviceId'>

/**
 * @description: Login interface parameters
 */
export interface LoginParams {
  account: string
  password: string
  code?: string
}

/**
 * @description: Login interface parameters
 */
export interface UserRegisterParams {
  account?: string
  captcha: string
  mobile: string
  password?: string
  userId: Number
}

/**
 * @description: Login interface parameters
 */
export interface PhoneLoginParams {
  captcha: string
  mobile: string
  deviceId: string | any
}
/**
 * @description: 获取验证码
 */
export interface ReqGetParams {
  captchaType: string
}
/**
 * @description: 验证验证码
 */
export interface ReqCheckParams {
  captchaType: string
  pointJson: string
  token: string
  mobile: string
}
/**
 * @description: 编辑用户信息
 */
export interface EditUser {
  logo: string
  nickName: string
  personSign: string
}

/**
 * @description: Login interface return value
 */
export interface UserInfo {
  /** 关注经纪人数量 */
  attentionBrokerNum: number
  /** 是否关注他 */
  attentionHe: boolean
  /** 所属城市 */
  cityName: string
  /** 城市编码 */
  cityCode: string
  /** vip过期时间 */
  expiredVip: string
  /** 钻石视频过期时间 */
  expiredGold: string
  /** 用户收藏数 */
  favoritesNum: number
  /** 禁言状态 true 禁言 false 未禁言 */
  forbiddenWord: boolean
  /** 推广赠送过期时间 */
  freeVip: string
  /** 用户免费观看上限 */
  freeWatches: number
  /** 用户性别 1-女,2-男 */
  gender: number
  /** 图片CDN域名 */
  imgDomain: string
  /** 邀请码 */
  inviteCode: string
  /** 是否up主 */
  isUpUser: boolean
  /** 推广总人数 */
  inviteUserNum: number
  /** 用户等级 */
  level: number
  /** 解锁楼凤数量 */
  lockNum: number
  /** 头像 */
  logo: string
  /** 手机号码 */
  mobile: string
  /** 用户昵称 */
  nickName: string
  /** 个性签名 */
  personSign: string
  /** 真实解锁楼凤数 */
  realLockNum: number
  /** 用户信息-安卓评论临时增加手机号 */
  phone: string
  /** 所属省份编码 */
  provinceCode: string
  /** 所属省份 */
  provinceName: string
  /** 用户购买视频数 */
  purVideosNum: number
  /** 是否有充值 */
  recharge: boolean
  /** SVIP标识 */
  svip: boolean
  /** 用户token */
  token: string
  /** 用户id。唯一 */
  userId: number
  /** 用户今日已观看 */
  watched: number
  /** 免费游戏次数 */
  adultGameFreeNum: number
  /** 用户背景图 */
  bgImg: string
  /** 我的个人资料中的背景图 */
  bgImgReview: string
  /** 背景图审核状态 1-审核中，2-审核通过，3-审核拒绝 */
  bgImgStatus: number
  /** 是否up主 */
  blogger: boolean
  /** 我的粉丝数 */
  bu: number
  /** up主推荐作品数(包含审核中和审核通过的) */
  bzRecommendNum: number
  /** 粉丝团人数 */
  fansGroupNum: number
  /** 是否是当前博主粉丝团的成员 */
  fansMember: boolean
  /** 钻石视频观看次数 */
  goldWatchNum: number
  /** 是否有粉丝团 */
  hasFansGroup: boolean
  /** 是否有审核通过的推荐作品 */
  hasPassRecommend: boolean
  /** 最新加入粉丝团的三个人 */
  newFans: string[]
  /** 用户未读消息数 */
  noticeNotReadNum: number
  /** 我的关注数 */
  ua: number
  /** VIP 钻石视频折扣（大于0，表示有折扣0.1-0.99折），小数点保留2位 */
  vipGoldVideoDis: number
  /** 用户VIP身份：0-普通用户;WEEK_CARD(2, "周卡"),
MONTH_CARD(3, "月卡"),

HONOR_CARD(5, "荣耀卡"),

FOREVER_CARD(4, "永久卡") */
  vipType:
    | UserVipStatus.普通用户
    | UserVipStatus.月卡
    | UserVipStatus.季卡
    | UserVipStatus.永久卡
    | UserVipStatus.年卡
  /** 用户作品数 */
  workNum: number
  /** 发布妹子数 */
  releaseNum: number
  /** 喜欢/收藏数 */
  videoFavoritesNum: number
  /** 是否经纪人 */
  broker: number
  /** 可发布妹子类型 */
  releaseType: number
  /** 是否有福利*/
  hasWelfare: boolean

  subscribeNum: number
  topicSubNum: number
  /** 影院会员类型 (0-普通用户; 23-影院终身卡; ) */
  cinemaVipType: UserCinemaVIPStatus.普通用户 | UserCinemaVIPStatus.影院终身卡
  /** 影院vip过期时间 */
  cinemaExpiredVip: string
  /** 头像框*/
  avatarFrame: string
  /** 首次登录 */
  firstLogin: boolean
  /** 图片数 */
  imgNum: number
  account: string
  aiNum:number
}

/**
 * @description: 修改自身信息
 */
export interface UpBrokerBySelfParams {
  logo?: string
  nickName?: string
  password?: string
  matchOrder?: boolean
}

/** 用户资产:余额、钻石、草榴券、优惠券 */
export interface UserAssets {
  /** 钱包余额 */
  bala: number
  /** 钻石余额 */
  gold: number
}

export interface UserType {
  attention: boolean
  logo: string
  nickName: string
  userId: number
  blogger: boolean
}
