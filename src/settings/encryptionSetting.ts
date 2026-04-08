/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/settings/encryptionSetting.ts
 * @Date: 2021-09-04 16:50:29
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-08-08 14:30:06
 * @Description:
 */
import { isDevMode } from '/@/utils/env'

// System default cache time, in seconds
// 系统默认缓存时间，以秒为单位
export const DEFAULT_CACHE_TIME = 60 * 60 * 24 * 365

// aes encryption key
// aes 加密密钥
export const cacheCipher = {
  key: '_111__0000__111@',
  iv: '@111__0000__111_',
}

// Whether the system cache is encrypted using aes
// 系统缓存是否使用aes加密
export const enableStorageEncryption = !isDevMode()
