/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/utils/dateUtil.ts
 * @Date: 2021-09-06 12:05:47
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-06 21:00:38
 * @Description:
 */
/**
 * Independent time operation tool to facilitate subsequent switch to dayjs
 */
import moment from 'moment'

const DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm'
const DATE_FORMAT = 'YYYY-MM-DD '
const DATE_TIME_SLASH_FORMAT = 'YYYY/MM/DD HH:mm'
const DATE_TIME_DOT_FORMAT = 'YYYY.MM.DD'

export function formatToDateTime(
  date: moment.MomentInput = null,
  format = DATE_TIME_FORMAT
): string {
  return moment(date).format(format)
}

export function formatToDate(date: moment.MomentInput = null, format = DATE_FORMAT): string {
  return moment(date).format(format)
}

export function formatToSlashDateTime(
  date: moment.MomentInput = null,
  format = DATE_TIME_SLASH_FORMAT
): string {
  return moment(date).format(format)
}

export function formatToDotDateTime(
  date: moment.MomentInput = null,
  format = DATE_TIME_DOT_FORMAT
): string {
  return moment(date).format(format)
}

export function seconds2Time(seconds: number) {
  const time = moment.duration(seconds, 'seconds')
  const h = time.hours()
  const m = time.minutes()
  const s = time.seconds()
  const format = h ? 'HH:mm:ss' : 'mm:ss'
  return moment({ h, m, s }).format(format)
}

export const dateUtil = moment
