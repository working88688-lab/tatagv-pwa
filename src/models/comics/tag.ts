/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/models/comics/Tag.ts
 * @Date: 2021-11-29 20:34:21
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-29 21:32:40
 * @Description:
 */

/** 漫画标签 */
export interface ComicsTagType {
  /** 标签id */
  tagId: number
  /** 标题 */
  title: string
  /** 排序 */
  sortNum: number
  /** 状态：0-正常 1-下架 */
  status: number
  id: string
}
