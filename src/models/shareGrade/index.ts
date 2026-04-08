/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zhiyin_app/src/models/shareGrade/index.ts
 * @Date: 2022-12-27 16:20:58
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-12-28 14:26:23
 * @Description:
 */
export interface ShareGradeBadeModel {
  /** 浏览记录次数/天 */
  browseNum: number
  /** 视频缓存次数/天 */
  cacheNum: number
  /** 免费视频数/天 */
  freeVideoNum: number
  /** 收藏次数/天 */
  keepNum: number
  /** 搜索次数/天 */
  searchNum: number
  /** 等级 */
  grade: number
  /** 邀请人数 */
  inviteUserNum: number
  /** 是否可评论 */
  canComment: boolean
  createdAt: string
  updatedAt: string
}
