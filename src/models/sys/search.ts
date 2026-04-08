/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/models/sys/search.ts
 * @Date: 2021-11-08 12:53:44
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-03 16:14:25
 * @Description:
 */

/**
 * @description: 搜索页 热门搜索
 * @param {*}
 * @return {*}
 */
export interface SearchHotWordType {
  /** 主键ID */
  foreignId: number
  /** id */
  id: string
  /** 跳转逻辑：3-成人漫画 4-成人小说 5-有声读物 6-性爱录音 */
  jumpType: number
  /** 标识：0-普通 1-新 2-热 3-荐 */
  label: number
  /** 排序 */
  sortNum: number
  /** 标题 */
  title: string
  /** 类型：3-成人漫画 4-成人小说 5-有声读物 6-性爱录音 */
  type: number
}

/** 视频搜索热词 */
export interface SearchVideoHotWordType {
  /** 封面 */
  coverImg: string
  /** 热词名称 */
  hotTitle: string
  /** 标识：1-普通 2-热 */
  mark: 1 | 2
  /** 热词编号 */
  sortNum: number
  id: string
  createdAt: string
  updatedAt: string
}
