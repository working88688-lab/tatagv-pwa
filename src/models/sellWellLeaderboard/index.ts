/*
 * @Author: ZhangXin
 * @Date: 2022-07-04 17:39:48
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-04 17:51:41
 * @FilePath: /occident_app/src/models/sellWellLeaderboard/index.ts
 * @Description:
 */

/**
 * @description: 热销排行榜分类数据类型
 */
export interface SellWellLeaderboardCategoryType {
  //类别 1:电影 2:电视剧 3:动画 4:VR 5:推荐
  categoryType: number
  //分类Id
  classifyId: number
  // 榜单Id
  leaderboardId: number
  // 榜单名称
  leaderboardName: string
  // 18禁
  r18: boolean
}
