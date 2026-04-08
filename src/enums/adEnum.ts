/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/enums/adEnum.ts
 * @Date: 2021-10-13 21:28:29
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 10:00:26
 * @Description:
 */

/**
 * @description: 广告状态
 */
export enum AdStatus {
  /** 开启 */
  ON = 1,
  /** 禁用 */
  OFF = 2,
}

/**
 * @description: 广告加载方式
 */
export enum AdLoadTypeEnum {
  /** 按排序 */
  SEQUENCE = 'SEQUENCE',
  /** 按权重 */
  WEIGHT = 'WEIGHT',
}

/**
 * @description: 广告类型
 */
export enum AdTypeEnum {
  IMG = 'IMG',
  VIDEO = 'VIDEO',
  SDK = 'SDK',
}

/**
 * @description: 广告位置
 */
export enum AdPlaceEnum {
  /** 启动页 750×1624 / 750×806 / 750×533 */
  START = 'START',
  /** 福利图标广告 150×150 */
  NAV_ICON = 'NAV_ICON',
  /** 弹窗九宫格图标 150×150 */
  INDEX_POP_ICON = 'INDEX_POP_ICON',
  /** 启动弹框 710×400 */
  START_POP_UP = 'START_POP_UP',
  /** 顶部竖版 Banner 230×320 */
  TOP_VERTICAL_BANNER = 'TOP_VERTICAL_BANNER',
  /** 顶部横版 Banner 710×400 */
  TOP_BANNER = 'TOP_BANNER',
  /** 播放页小图 300×60 */
  PLAY_PAGE_THUMBNAIL = 'PLAY_PAGE_THUMBNAIL',
  /** 插入广告 710×200 */
  INSERT_IMAGE = 'INSERT_IMAGE',
  /** 播放页开头广告 750×460 */
  LONG_VIDEO_PLAY_START = 'LONG_VIDEO_PLAY_START',
  /** 单列瀑布流横版广告 710×400 */
  ONE_COLUMN_WATERFALL_VERTICAL = 'ONE_COLUMN_WATERFALL_VERTICAL',
  /** 两列瀑布流竖版广告 348×486 */
  TWO_COLUMN_WATERFALL_VERTICAL = 'TWO_COLUMN_WATERFALL_VERTICAL',
  /** 三列瀑布流竖版广告 230×320 */
  THREE_COLUMN_WATERFALL_VERTICAL = 'THREE_COLUMN_WATERFALL_VERTICAL',
  /** 文字广告（最多4个字） */
  TEXT = 'TEXT',
  /** 悬浮图标文字广告 150×150 */
  FLOATING_ICON_BOTTOM_RIGHT = 'FLOATING_ICON_BOTTOM_RIGHT',
  /** 播放页暂停广告 348×196 */
  LONG_VIDEO_PAUSE = 'LONG_VIDEO_PAUSE',
  /** 插入图标广告 150×150 */
  INSERT_ICON = 'INSERT_ICON',
  /** 评论区广告（配置文字） */
  COMMENT_TEXT = 'COMMENT_TEXT',
  /** 短视频全屏广告 750×1624 */
  FULL_SCREEN = 'FULL_SCREEN',
  /** 福利中心 配置文字和超链接 */
  OFFICIAL_BENEFITS_TEXT = 'OFFICIAL_BENEFITS_TEXT',
  /** 应用中心 配置文字和超链接 */
  APPLICATION_CENTER = 'APPLICATION_CENTER',
  /** 跑马灯 配置文字和超链接 */
  MARQUEE_TEXT = 'MARQUEE_TEXT',
  /** 社区应用中心广告 150*150 */
  DYNAMIC_APPLICATION_ICON = 'DYNAMIC_APPLICATION_ICON',
  /** 公告文字广告 配置文字和超链接 */
  ANNOUNCEMENT_TEXT = 'ANNOUNCEMENT_TEXT',
}

/**
 * @description: 广告跳转类型
 */
export enum AdJumpTypeEnum {
  INNER = 1,
  GET_OUT,
}
