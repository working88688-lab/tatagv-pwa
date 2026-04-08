/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zhiyin_app/src/utils/time/index.ts
 * @Date: 2021-10-21 23:11:54
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-04-25 20:53:37
 * @Description:
 */
function add0(m: number) {
  return m < 10 ? '0' + m : m
}
export function timeFormat(timestamp: string, str = '.') {
  //timestamp是整数，否则要parseInt转换,不会出现少个0的情况
  const time = new Date(timestamp)
  const year = time.getFullYear()
  const month = time.getMonth() + 1
  const date = time.getDate()
  const hours = time.getHours()
  const minutes = time.getMinutes()
  const seconds = time.getSeconds()
  return (
    year +
    str +
    add0(month) +
    str +
    add0(date) +
    ' ' +
    add0(hours) +
    ':' +
    add0(minutes) +
    ':' +
    add0(seconds)
  )
}

export const getDate = (d: number) => {
  // const left = (Date.now() - d) / minute;
  // if (left < 62) return LeftEnum[Math.ceil(left)];
  const today = new Date(Date.now())
  const todayYear = today.getFullYear()
  const todayMo = today.getMonth() + 1
  const todayDate = today.getDate()
  const dd = new Date(d)
  const y = dd.getFullYear()
  const mo = dd.getMonth() + 1
  const date = dd.getDate()
  const h = dd.getHours()
  const m = dd.getMinutes()
  const mm = m > 9 ? m : `0${m}`
  if (todayDate > date || todayMo > mo || todayYear > y) {
    return `${y}-${mo}-${date} ${h} : ${mm}`
  }
  return `${h} : ${mm}`
}

export function timeDate(timestamp: string) {
  //timestamp是整数，否则要parseInt转换,不会出现少个0的情况
  const time = new Date(timestamp)
  const year = time.getFullYear()
  const month = time.getMonth() + 1
  const date = time.getDate()

  return year + '-' + add0(month) + '-' + add0(date)
}

/** 时间前 */

export const beforeTime = (n: string) => {
  const nowTime = new Date().getTime()
  const bTime = new Date(n).getTime()
  const cha = nowTime - bTime
  if (cha < 60000) {
    return `刚刚发布`
  } else if (60000 <= cha && cha < 3600000) {
    return `${Math.floor(cha / 1000 / 60)}分钟前`
  } else if (3600000 <= cha && cha < 86400000) {
    return `${Math.floor(cha / 1000 / 60 / 60)}小时前`
  } else {
    return timeDate(n)
  }
}

/** 年月日 */

export function time(v: string) {
  const date = new Date(v)
  const y = date.getFullYear()
  const m = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1
  const d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  return `${y}-${m}-${d}`
}

/** 月日 */

export function monthday(v: string) {
  const date = new Date(v)
  const m = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1
  const d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  return `${m}月${d}日`
}

/** 年月日 */

export function newTime(v: string) {
  const date = new Date(v)
  const y = date.getFullYear()
  const m = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : date.getMonth() + 1
  const d = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  const h = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours()
  const f = date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes()
  const s = date.getSeconds() < 10 ? `0${date.getSeconds()}` : date.getSeconds()
  return `${y}年${m}月${d}日 ${h}:${f}:${s}`
}

export function getTimestamp(timestamp: string) {
  //timestamp是整数，否则要parseInt转换,不会出现少个0的情况
  const time = new Date(timestamp).getTime()
  const now = new Date().getTime()

  return time - now
}
