/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/enums/cacheEnum.ts
 * @Date: 2021-09-01 22:20:46
 * @LastEditors: lichunfeng
 * @LastEditTime: 2022-07-11 15:32:10
 * @Description:
 */
// token key
export const TOKEN_KEY = 'TOKEN__'

// user info key
export const USER_INFO_KEY = 'USER__INFO__'

// project config key
export const PROJ_CFG_KEY = 'PROJ__CFG__KEY__'

// base global local key
export const APP_LOCAL_CACHE_KEY = 'COMMON__LOCAL__KEY__'

/** 基本全局会话 key */
export const APP_SESSION_CACHE_KEY = 'COMMON__SESSION__KEY__'

/** 用户视频观看历史记录 */
export const USER_VIDEO_HISTORY_KEY = 'USER__VIDEO__HISTORY__'

/** 用户短视频观看历史记录 */
export const USER_SHORT_VIDEO_HISTORY_KEY = 'USER_SHORT_VIDEO_HISTORY__'

/**  社区视频 */
export const USER_COMMUNITY_HISTORY_KEY = 'USER_COMMUNITY_HISTORY_'

/** 漫画观看记录 */
export const USER_COMMIC_HISTORY_KEY = 'USER__COMMIC__HISTORY__'

export const CHATS = 'CHATS__'

export enum CacheTypeEnum {
  SESSION,
  LOCAL,
}
