/*
 * @Author: yin_shi_1251
 * @FilePath: /zhiyin/src/workers/DecryptWorker.ts
 * @Date: 2021-12-17 11:42:47
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-17 12:07:58
 * @Description:
 */
import CryptoJS from 'crypto-js'
const ctx: Worker = self as any

function decrypt({ source, token }: { source: string; token: string }) {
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

const onMessage = ({ data }: MessageEvent<{ source: string; token: string }>) => {
  postMessage(decrypt(data))
}

ctx.addEventListener('message', onMessage)
