/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/loadImage.ts
 * @Date: 2021-04-30 21:32:42
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-11 17:01:15
 * @Description:
 */
import axios from 'axios'
import { appStore } from '/@/store/modules/app'
import md5 from 'crypto-js/md5'

const firstLength = 100

export function str2bytes(str: string): number[] {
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
  return bytes
}

export const KEY = str2bytes(`2020-zq3-888`)

function transformArrayBufferToBase64(bytes: Uint8Array) {
  let binary = ''
  for (let len = bytes.byteLength, i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return window.btoa(binary)
}

export function load(linkImg: string): Promise<string> {
  return new Promise((resolve, _) => {
    axios.get(linkImg, { responseType: 'blob' }).then((res) => {
      const reader = new FileReader()
      reader.readAsArrayBuffer(res.data)
      reader.onload = function (e: ProgressEvent<FileReader>) {
        const data = e.target!.result
        const bytes = new Uint8Array(data as ArrayBuffer)
        for (let i = 0; i < firstLength; i++) {
          bytes[i] ^= KEY[i % KEY.length]
        }
        const img = transformArrayBufferToBase64(bytes)
        resolve(`data:image/png;base64,${img}`)
      }
    })
  })
}

export async function xorImageFile(file: File): Promise<ArrayBuffer> {
  return new Promise(async (resolve) => {
    await file.arrayBuffer().then((buffer) => {
      const nb = new Int8Array(buffer)
      for (let i = 0; i < firstLength; i++) {
        nb[i] ^= KEY[i % KEY.length]
      }
      resolve(nb)
    })
  })
}

export function fetchPlayUrl(path: string) {
  return new Promise((resolve, _) => {
    const token = appStore.getTokenState
    const t = `${Date.now()}`
    const s = t.slice(3, 8)
    axios
      .get(`/api/m3u8/decode?path=${path}`, {
        headers: {
          t,
          Authorization: token,
          s: md5(s),
        },
      })
      .then((res) => {
        resolve(res.data)
        // const reader = new FileReader()
        // reader.readAsArrayBuffer(res.data)
        // reader.onload = function (e: ProgressEvent<FileReader>) {
        //   const data = e.target!.result
        //   resolve(URL.createObjectURL(data))
        // }
      })
  })
}
