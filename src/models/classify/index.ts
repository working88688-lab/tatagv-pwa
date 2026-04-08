/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/models/classify/index.ts
 * @Date: 2022-03-09 20:45:56
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-28 22:59:51
 * @Description:
 */
import { ClassifyTypeEnum, ClassifyMarkTypeEnum } from '/@/enums/videoEnum'
/**
 * @description: 视频分类
 */
export interface ClassifyType {
  /** 分类Id */
  classifyId: number
  /** 分类名称 */
  classifyTitle: string
  /** 排序字段 */
  sortNum: number
  /** 标签列表 */
  stationIds: number[]
  /** 类型：1-频道 2-普通*/
  type: ClassifyTypeEnum.频道 | ClassifyTypeEnum.普通 | ClassifyTypeEnum.UP
  /** 作品数量 */
  videoNum: number
  /** 视频分类, 菜单标记: 1-视频 页面展示频道 和 视频列表  2-动画  页面只展示频道 */
  mark: ClassifyMarkTypeEnum.Video | ClassifyMarkTypeEnum.Cartoon
  /** 视频展示 频道名称 */
  name: string
  /** 启用/禁用 */
  status: boolean
  /** id */
  id: string
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
}
