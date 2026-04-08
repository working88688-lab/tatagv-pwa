/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/models/fiction/anchor.ts
 * @Date: 2021-10-20 23:02:07
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-06 12:01:44
 * @Description: 小说
 */
import type { FictionClassType, FictionBaseType } from './index'

export interface AnchorType {
  /** 禁用/启用 */
  able: boolean
  /** 主播id */
  anchorId: number
  /** 主播头像 */
  anchorLogo: string
  /** 主播名称 */
  anchorName: string
  /** 关注 */
  attention: boolean
  /** 关注数 */
  attentionNum: number
  /** 小说分类 */
  classList: Pick<FictionClassType, 'classId' | 'title'>[]
  /** 伪造被观看次数 */
  fakeWatchTimes: number
  /** 小说数据 */
  fictionBaseList: FictionBaseType[]
  /** 小说ID */
  fictionIds: number[]
  /** 图片CDN域名 */
  imgDomain: string
  /** 排序 */
  sortNum: number
  /** 作品数 */
  workNum: string
  id: string
  createdAt: string
  updatedAt: string
}
