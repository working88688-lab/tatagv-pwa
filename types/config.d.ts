/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/types/config.d.ts
 * @Date: 2021-09-01 22:00:45
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 23:12:13
 * @Description:
 */
import { PermissionModeEnum, RouterTransitionEnum } from '/@/enums/appEnum'

import { CacheTypeEnum } from '/@/enums/cacheEnum'

export interface TransitionSetting {
  //  Whether to open the page switching animation
  enable: boolean
  // Route basic switching animation
  basicTransition: RouterTransitionEnum
  // Whether to open page switching loading
  openPageLoading: boolean
  // Whether to open the top progress bar
  openNProgress: boolean
}

export interface ProjectConfig {
  // Storage location of permission related information
  // 权限相关的缓存存储在 sessionStorage 或 localStorage
  permissionCacheType: CacheTypeEnum
  // Permission mode
  // 权限模式
  permissionMode: PermissionModeEnum
  // Animation configuration
  // 动画配置
  transitionSetting: TransitionSetting
  // Use error-handler-plugin
  useErrorHandle: boolean
  // Is it possible to embed iframe pages
  // 是否可以嵌入 iframe 页面
  canEmbedIFramePage: boolean
  // Whether to delete unclosed messages and notify when switching the interface
  closeMessageOnSwitch: boolean
  // Whether to cancel the http request that has been sent but not responded when switching the interface.
  removeAllHttpPending: boolean
}

export interface GlobConfig {
  // Site title
  title: string
  // Service interface url
  apiUrl: string
  // Upload url
  uploadUrl?: string
  //  Service interface url prefix
  urlPrefix?: string
  // Project abbreviation
  shortName: string
}

export interface GlobEnvConfig {
  // Site title
  VITE_GLOB_APP_TITLE: string
  // Service interface url
  VITE_GLOB_API_URL: string
  // Service interface url prefix
  VITE_GLOB_API_URL_PREFIX?: string
  // Project abbreviation
  VITE_GLOB_APP_SHORT_NAME: string
  // Upload url
  VITE_GLOB_UPLOAD_URL?: string
}
