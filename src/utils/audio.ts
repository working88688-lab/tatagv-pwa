/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/audio.ts
 * @Date: 2021-10-22 15:36:04
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-20 21:00:03
 * @Description:
 */
import axios from 'axios'

/**
 *  1 3498169   blob  int8
 *  2 3402947   arrayBuffer uint8
 *  3 3402947   blob  uint8
 */
const FiveM = 1024 * 1024 * 5

export function fetchAudipMetadata(link: string): Promise<{
  range: number
}> {
  return new Promise((resolve) => {
    axios
      .get(link, {
        responseType: 'arraybuffer',
        headers: {
          Range: 'bytes=0-1',
        },
      })
      .then((r) => {
        resolve({
          range: Number(r.headers['content-range']?.split(' ')[1].split('/')[1]),
        })
      })
  })
}

export function handleDownAudio(link: string): Promise<ArrayBuffer> {
  return new Promise((resolve) => {
    axios
      .get(link, {
        responseType: 'arraybuffer',
      })
      .then((r) => resolve(new Uint8Array(r.data as ArrayBuffer).map((b) => b ^ 97)))
  })
}
