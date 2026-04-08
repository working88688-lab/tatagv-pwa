/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/models/video/baseTag.ts
 * @Date: 2021-09-10 18:17:47
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-23 18:45:04
 * @Description:
 */
import type { ClassifyType } from './classify'

/**
 * @description: 视频标签 model
 * @param {*}
 * @return {*}
 */
export interface VideoBaseTagType {
  /** 排序字段 */
  sortNum: number
  /** 标签id */
  tagsId: number
  /** 标签名称 */
  tagsTitle: string
  /** 视频数 */
  videoNum: number
  /** 视频观看数 */
  watchNum: number
  /** 启用/禁用 */
  status: boolean
  id: string
  updatedAt: string
  createdAt: string
}
