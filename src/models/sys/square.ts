/*
 * @Author: lichunfeng
 * @Date: 2021-10-15 17:28:08
 * @LastEditors: lichunfeng
 * @LastEditTime: 2021-10-15 17:39:05
 * @Description:
 */
/**
 * @description: 获取动态列表
 */
export interface GetDynamicParams {
  lastDynamicId?: number
  loadType: number
  page?: number
  pageSize?: number
}
