export interface HomePageActivityType {
  /** 活动结束时间 */
  actEndAt: string
  /** 活动ID/活动编号 */
  actId: number
  /** 活动发起方 */
  actInitiator: string
  /** 活动备注/说明 */
  actRemark: string
  /** 活动奖励描述 */
  actReward: string
  /** 活动规则 */
  actRule: string
  /** 活动范围/对象 */
  actScope: string
  /** 活动开始时间 */
  actStartAt: string
  /** 活动标题 */
  actTitle: string
  /** 活动URL跳转地址 */
  actUrl: string
  /** 弹窗图 */
  altPicture: string
  /** 个人中心图 */
  centerPicture: string
  /** 悬浮图 */
  coverPicture: string
  /** 创建时间 */
  createdAt: string
  /** 活动ID */
  id: string
  /** 跳转类型：1、内部跳转 2、外部跳转 */
  jumpType: number
  /** 活动状态：0-开启 1-关闭 */
  status: number
  /** 活动活动类型：1-普通活动 2-ai活动 */
  type: number
  /** 更新时间 */
  updatedAt: string
}
