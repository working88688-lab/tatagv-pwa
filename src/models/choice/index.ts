/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/models/choice/index.ts
 * @Date: 2022-03-09 21:03:09
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-09 21:05:10
 * @Description:
 */
/** 合集 */
export interface VideoChoiceType {
  /** 背景图 */
  background: string
  /** 主题id */
  choiceId: number
  /** 主题名称 */
  choiceTitle: string
  /** 封面 */
  coverImg: string
  /** 描述 */
  desc: string
  /** 是否新上：1-是 0-否 */
  mark: number
  /** 排序字段 */
  sortNum: number
  /** 频道封面 */
  stationImg: string
  /** 视频数 */
  videoNum: number
  id: string
  createdAt: string
  updatedAt: string
}
