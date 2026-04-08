/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/utils/uuid.ts
 * @Date: 2021-11-04 21:17:18
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-04 22:27:26
 * @Description:
 */
export function createDeviceId() {
  let d = new Date().getTime()
  if (window.performance && typeof window.performance.now === 'function') {
    // use high-precision timer if available
    d += performance.now()
  }
  return (
    'h5_' +
    'xxxxxxxx_xxxx_4xxx_yxxx_xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      // d是随机种子
      let r = (d + Math.random() * 16) % 16 | 0
      d = Math.floor(d / 16)
      return (c == 'x' ? r : (r & 0x3) | 0x8).toString(16)
    })
  ).slice(0, 32)
}
