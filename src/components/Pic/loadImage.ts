/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * @Author: yin_shi_1251
 * @FilePath: /life-candy/src/utils/loadImage.ts
 * @Date: 2021-04-30 21:32:42
 * @LastEditors: lichunfeng
 * @LastEditTime: 2021-11-04 14:46:08
 * @Description:
 */
import axios from 'axios'
const firstLength = 100

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function str2bytes(str: string) {
  const bytes = []
  const len = str.length
  for (let i = 0; i < len; i++) {
    const c = str.charCodeAt(i)
    if (c >= 0x010000 && c <= 0x10ffff) {
      bytes.push(((c >> 18) & 0x07) | 0xf0)
      bytes.push(((c >> 12) & 0x3f) | 0x80)
      bytes.push(((c >> 6) & 0x3f) | 0x80)
      bytes.push((c & 0x3f) | 0x80)
    } else if (c >= 0x000800 && c <= 0x00ffff) {
      bytes.push(((c >> 12) & 0x0f) | 0xe0)
      bytes.push(((c >> 6) & 0x3f) | 0x80)
      bytes.push((c & 0x3f) | 0x80)
    } else if (c >= 0x000080 && c <= 0x0007ff) {
      bytes.push(((c >> 6) & 0x1f) | 0xc0)
      bytes.push((c & 0x3f) | 0x80)
    } else {
      bytes.push(c & 0xff)
    }
  }
  return bytes
}

export const KEY = str2bytes(`2020-zq3-888`)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformArrayBufferToBase64(bytes: any) {
  let binary = ''
  for (let len = bytes.byteLength, i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return window.btoa(binary)
}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function load(linkImg: any) {
  return new Promise((resolve) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    axios.get(linkImg, { responseType: 'blob' }).then((res: any) => {
      const reader = new FileReader()
      reader.readAsArrayBuffer(res.data)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reader.onload = function (e: any) {
        const data = e.target.result
        const bytes = new Uint8Array(data)
        for (let i = 0; i < firstLength; i++) {
          bytes[i] ^= KEY[i % KEY.length]
        }
        const img = transformArrayBufferToBase64(bytes)
        resolve(`data:image/png;base64,${img}`)
      }
    })
  })
}
