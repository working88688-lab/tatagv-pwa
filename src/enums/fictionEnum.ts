/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/enums/fictionEnum.ts
 * @Date: 2021-10-16 15:33:18
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-18 17:36:57
 * @Description:
 */

/**
 * @description: 小说类型
 */
export enum FictionTypeEnum {
  /** 文字小说 */
  TEXT = 1,
  /** 音频小说 */
  AUDIO,
}

/**
 * @description: 小说状态：0-正常 1-下架
 */
export enum FictionStatusEnum {
  /** 正常 */
  NORMAL,
  /** 下架 */
  OFF,
}

/**
 * @description: 小说篇幅：1、长篇小说 2、短篇小说
 */
export enum FictionSpaceEnum {
  /** 长 */
  LONG = 1,
  /** 短 */
  SHORT,
}

/**
 * @description: 排序方式：1-最新 2-最热 3-最多收藏，默认1
 * @param {*}
 * @return {*}
 */
export enum FictionSortEnum {
  /** 最新 */
  NEW = 1,
  /** 最热 */
  HOT,
  /** 最多 */
  LIKE,
}
