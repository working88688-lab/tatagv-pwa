/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/enums/videoEnum.ts
 * @Date: 2021-09-27 20:29:04
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-08 09:58:56
 * @Description:
 */

/** 视频类型 */
export enum VideoPayTypeEnum {
  /** 0-普通视频 1-VIP视频 2-付费视频 */
  // '所有类型' = -1,
  '普通视频',
  'VIP视频',
  '付费视频',
}

/** 视频标记(视频, 漫画) */
export enum VideoMarkEnum {
  'Video' = 1,
  'Comics',
}

/** 视频排序, 默认 -- 最新 */
export enum VideoSortEnum {
  '默认' = 0,
  '最新',
  '播放最多',
  '收藏最多',
}

/** why 不能观看 */
export enum ReasonTypeEnum {
  '无次数' = 1,
  '需要付费',
  '需要vip',
  '订阅',
  '人人影院',
  '年卡vip',
}

/** 根据合集查询视频的, 排序方式 */
export enum ChoiceSortEnum {
  '最新' = 1,
  '最热',
}

/** 获取所有女优列表参数 */
export enum ActressClassEnum {
  '全部',
  '最新',
  '片量',
}

/** 视频分类 type enum 1-频道 2-普通 3-UP主  */
export enum ClassifyTypeEnum {
  '频道' = 1,
  '普通',
  'UP',
}

/** 视频分类, 菜单标记: 1-视频 2-特殊 */
export enum ClassifyMarkTypeEnum {
  /** 视频,页面展示频道 和 视频列表 */
  'Video' = 1,
  /** 特殊, 页面只展示频道 */
  'Cartoon',
}
