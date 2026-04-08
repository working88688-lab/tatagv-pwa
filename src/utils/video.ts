/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/video.ts
 * @Date: 2021-04-21 20:06:44
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-20 18:20:06
 * @Description:
 */

import axios from 'axios'
const firstLength = 100

export function str2bytes(str: string): Array<any> {
  const bytes: number[] = []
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
  return bytes // [97]
}

export const KEY = str2bytes(`a`)

function transformArrayBufferToBase64(bytes: Uint8Array) {
  let binary = ''
  for (let len = bytes.byteLength, i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return window.btoa(binary)
}

export function handleVideo(linkImg: string): Promise<ArrayBuffer> {
  return new Promise((resolve, _) => {
    axios.get(linkImg, { responseType: 'blob' }).then(async (res) => {
      // @ts-ignore
      await res.data.arrayBuffer().then((buffer) => {
        const bytes = new Int8Array(buffer)
        const length = buffer.byteLength
        for (let i = 0; i < length; i++) {
          bytes[i] ^= 97
        }
        resolve(bytes)
      })
    })
  })
}

export async function xorVideoFile(file: File): Promise<ArrayBuffer> {
  return new Promise(async (resolve) => {
    await file.arrayBuffer().then((buffer) => {
      const nb = new Int8Array(buffer)
      const length = buffer.byteLength
      for (let i = 0; i < length; i++) {
        nb[i] ^= 97
      }
      resolve(nb)
    })
  })
}
