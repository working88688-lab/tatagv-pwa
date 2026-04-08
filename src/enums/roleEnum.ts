/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/enums/roleEnum.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-01 20:06:31
 * @Description:
 */
import cinemaVIPLifelongIcon from '/@/assets/SVIP/SVIP_cinema_rights_lifelong_badge_logo_icon.png'

// 登录/未登录 ，用户类型有 普通用户、VIP、至尊VIP
export enum RoleEnum {
  // Tourist 游客 未登录
  TOURIST = 'tourist',
  // General 普通用户
  GENERAL = 'general',
  // VIP
  VIP = 'vip',
  // 至尊Vip
  SVIP = 'svip',
}
/**WEEK_CARD(2, "周卡"),

MONTH_CARD(3, "月卡"),

HONOR_CARD(5, "荣耀卡"),

FOREVER_CARD(4, "永久卡") */

export enum UserVipStatus {
  '普通用户' = 0,
  '月卡' = 3,
  '季卡' = 4,
  '年卡' = 5,
  '永久卡' = 6,
}

export enum UserCinemaVIPStatus {
  '普通用户' = 0,
  '影院终身卡' = 23,
}

export namespace UserCinemaVIPStatus {
  export function getTypeIconSrc(VIPStatus?: UserCinemaVIPStatus): string {
    switch (VIPStatus) {
      case UserCinemaVIPStatus.影院终身卡:
        return cinemaVIPLifelongIcon
      default:
        return ''
    }
  }
}
