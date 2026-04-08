/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/models/baseModel.ts
 * @Date: 2021-09-09 11:48:11
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-04 16:28:48
 * @Description:
 */

import { LetterEnum } from '/@/enums/appEnum'
export interface BasicPageParams {
  page: number
  pageSize: number
}

export interface BasicFetchResult<T extends any> {
  items: T
  total: number
}

/**
 * @description: 女优
 */
export interface ActressType {
  /** 女优ID */
  actressId: number
  /** 女优名称 */
  actressName: string
}
