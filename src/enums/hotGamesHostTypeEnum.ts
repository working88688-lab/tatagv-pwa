/*
 * @Author: ZhangXin
 * @Date: 2022-03-14 14:14:04
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-05 11:33:56
 * @FilePath: /occident_app/src/enums/hotGamesHostTypeEnum.ts
 * @Description:
 */

/** 热门游戏主机类型  */

export enum HotGamesHostTypeEnum {
  // Android/PC
  ALL = 0,
  // Android
  ANDROID,
  // PC
  PC,
}

/** 热门游戏主机类型获取原始值名静态方法  */

export namespace HotGamesHostTypeEnum {
  export function getRawValueName(type?: HotGamesHostTypeEnum): string {
    switch (type) {
      case HotGamesHostTypeEnum.ALL:
        return 'Android/PC'
      case HotGamesHostTypeEnum.ANDROID:
        return 'Android'
      case HotGamesHostTypeEnum.PC:
        return 'PC'
      default:
        return ''
    }
  }
}
