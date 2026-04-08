/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/enums/tran.ts
 * @Date: 2021-09-27 23:58:42
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-09 09:36:53
 * @Description:
 */

/** VIP卡类型 */
export enum VipCardTypeEnum {

  /** 月卡 */
  Moon = 3,
  /**  季卡 */
  Quater = 4,
  /** 年卡 */
  Year = 5,
  /** 永久 */
  ForEver = 6,
}

/** Vip card 状态 1：激活 2：下架 */
export enum VipCardStatusEnum {
  Active = 1,
  Off,
}

/**
 * 充值类型
 *
 * @description 1-常规充值 2-购买vip 3-购买钻石 4-秒杀vip 13-购买门票
 */
export enum RechargeTypeEnum {
  '常规充值' = 1,
  '购买VIP',
  '购买钻石',
  '秒杀VIP',
  '购买门票' = 13,
}
