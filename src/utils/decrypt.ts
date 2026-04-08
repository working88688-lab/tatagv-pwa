/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/decrypt.ts
 * @Date: 2021-09-10 12:36:19
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-15 22:49:56
 * @Description:
 */
import { getToken } from './auth'
import { appStore } from '/@/store/modules/app'
import CryptoJS from 'crypto-js'

export function decrypt(source: string) {
  const token = appStore.getTokenState || getToken()
  const key = token.slice(2, 18)

  let encryptedHexStr = CryptoJS.enc.Base64.parse(source)
  let srcs = CryptoJS.enc.Base64.stringify(encryptedHexStr)
  const iv = CryptoJS.enc.Utf8.parse(key)

  const cfg = {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  }

  //@ts-ignore
  const decrypt = CryptoJS.AES.decrypt(srcs, CryptoJS.enc.Utf8.parse(key), cfg)

  let decryptedStr = decrypt.toString(CryptoJS.enc.Utf8)

  return JSON.parse(decryptedStr.toString())
}
