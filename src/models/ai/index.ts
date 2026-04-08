/*
 * @Author: lichunfeng
 * @Date: 2023-10-12 21:00:21
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-11-16 16:06:28
 * @Description:
 */

/** AI模板 */

export interface AiStencil {
  amount: number
  createdAt: string
  fileName: string
  fileServerId: string
  originalImg: string
  playTime: number
  status: number
  stencilId: string
  stencilName: string
  type: string
  updatedAt: string
  playPath: string
  authKey: string
}

/** AI入口 */
export interface AIEntranceConfig {
  createdAt: string
  id: string
  img: string
  status: boolean
  updatedAt: string
  rcPrice: number
}

/** AI模板分类 */

export interface AiStencilClassify {
  classId: number
  classTitle: string
}
