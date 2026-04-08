import { AdPlaceEnum } from '/@/enums/adEnum'

export type AdPlaceType =
  | AdPlaceEnum.START
  | AdPlaceEnum.NAV_ICON
  | AdPlaceEnum.INDEX_POP_ICON
  | AdPlaceEnum.START_POP_UP
  | AdPlaceEnum.TOP_VERTICAL_BANNER
  | AdPlaceEnum.TOP_BANNER
  | AdPlaceEnum.PLAY_PAGE_THUMBNAIL
  | AdPlaceEnum.INSERT_IMAGE
  | AdPlaceEnum.LONG_VIDEO_PLAY_START
  | AdPlaceEnum.ONE_COLUMN_WATERFALL_VERTICAL
  | AdPlaceEnum.TWO_COLUMN_WATERFALL_VERTICAL
  | AdPlaceEnum.THREE_COLUMN_WATERFALL_VERTICAL
  | AdPlaceEnum.TEXT
  | AdPlaceEnum.FLOATING_ICON_BOTTOM_RIGHT
  | AdPlaceEnum.LONG_VIDEO_PAUSE
  | AdPlaceEnum.INSERT_ICON
  | AdPlaceEnum.COMMENT_TEXT
  | AdPlaceEnum.FULL_SCREEN
  | AdPlaceEnum.OFFICIAL_BENEFITS_TEXT
  | AdPlaceEnum.APPLICATION_CENTER
  | AdPlaceEnum.MARQUEE_TEXT
  | AdPlaceEnum.DYNAMIC_APPLICATION_ICON
  | AdPlaceEnum.ANNOUNCEMENT_TEXT

/**
 * @description: 广告详情
 */
export interface AdvertisementInfo {
  /** apk地址 */
  apkLink: string
  /** 插入间隔数 */
  insertIntervalsNum: number
  /** 广告名称 */
  name: string
  /** 广告链接 */
  link: string
  /** 广告类型 */
  labelType: number
  /** 广告id */
  id: string
  /** 广告位置 */
  adPlace: AdPlaceType
  /** 权重 */
  importanceNum: number
  /** 最小停留时间 */
  minStaySecond: number
  /** 广告描述 */
  adDescription: string
  /** 广告站点 */
  stations: AdStation[]
  /** 广告信息 */
  adInformation: AdInfomation
  ///这个字段手动加上去的
  weightSum: number
  createdAt: string
  updatedAt: string
  /** 应用中心名称 */
  appCenterName?: string
  /** 福利中心名称 */
  welfareCenterName?: string
}

export interface AdStation {
  /** 广告站点id */
  stationId: number
  /** 广告站点名称 */
  stationName: string
  /** 广告站点app */
  app: string
  /** 广告站点排序 */
  sortNum: number
  /** 广告站点类型 */
  type: number
  /** 广告站点id */
  id: string
  /** 广告站点状态 */
  status: number
}
export interface AdInfomation {
  /** 广告图片 */
  adImagePath: string
}
