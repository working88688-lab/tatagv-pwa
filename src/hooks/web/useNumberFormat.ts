/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/hooks/web/useNumberFormat.ts
 * @Date: 2021-11-22 22:34:07
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-01-07 11:29:07
 * @Description:
 */
export default function useNumberFormat(value: number, unit = 'w') {
  if (value < 10000) return value
  const i = Math.floor(Math.log(value) / Math.log(10000))
  return (value / Math.pow(10000, i)).toFixed(2) + unit
}
