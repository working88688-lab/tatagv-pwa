/*
 * @Author: zi_qi
 * @Date: 2022-06-06 11:41:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-06-06 11:42:15
 * @Description:
 */
/** 合集 */
export interface ColletcType {
  collectionCoverImg: string
  collectionId: number
  collectionName: string
  createdAt: string
  sortNum: number
  updatedAt: string
  userId: number
  videoNum: number
}



//系列创建参数
export interface SeriesParams {
  collectionCoverImg: string
  collectionName: string
}
