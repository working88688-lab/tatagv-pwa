import { ref, watch } from 'vue'
import { adReportStore } from './adReportStore'
import { DataReportingParams } from './models'
import { UserInfo } from '/@/models/sys/userModel'
import { dataReporter } from '/@/modules/dataReport'
import { appStore } from '/@/store/modules/app'
const getUserInfo = () => {
  // TODO 获取用户需要提出去，不同的APP存的不一样
  return appStore.getUserInfoState
}

const isVip = () => {
  return appStore.getUserIsVipStatus
}
const gUuid = (): string => {
  return Array.from({ length: 32 }, (_, i) => {
    if (i === 12) return '4'
    if (i === 16) return ((Math.random() * 4) | 8).toString(16)
    return ((Math.random() * 16) | 0).toString(16)
  }).join('')
}

// 获取baseReq
export const getBaseReq = (params: DataReportingParams) => {
  let userInfo = {} as UserInfo
  if (params.event !== 'app_install') {
    userInfo = getUserInfo()
  }
  let baseReq: DataReportingParams = {
    event: params.event, // landing_page_click
    channel: '', // 渠道码
    event_id: gUuid(), // 事件唯一标识
    app_id: 'JHG-002', // 写死或通过配置注入
    uid: String(userInfo?.userId || ''),
    sid:
      sessionStorage.getItem('sid') ||
      (() => {
        const id = gUuid()
        sessionStorage.setItem('sid', id)
        return id
      })(),

    client_ts: Math.floor(Date.now() / 1000),
    device: 'ios',
    device_id:
      localStorage.getItem('deviceId') ||
      (() => {
        const id = gUuid()
        localStorage.setItem('deviceId', id)
        return id
      })(), // uuid 存 localStorage

    user_agent: navigator.userAgent,
    device_brand: '', // Web 无需上报
    device_model: '', // Web 无需上报
    trace_id: localStorage.getItem('deviceId') || '',
  }
  // 如果传了事件对象e,那么从事件属性上拿坐标点
  if (params.e) {
    const e = params.e
    const x_percent = Math.floor((e.clientX / window.screen.width) * 100)
    const y_percent = Math.floor((e.clientY / window.screen.height) * 100)
    baseReq = {
      ...baseReq,
      click_page_x: params.e.clientX,
      click_page_y: params.e.clientY,
      click_x_percent: x_percent,
      click_y_percent: y_percent,
      screen_width: window.screen.width,
      screen_height: window.screen.height,
    }
    delete params.e
  }
  if (params.user_type) {
    baseReq.user_type = 'normal'
    if (isVip()) {
      baseReq.user_type = 'vip'
    }
  }
  return baseReq
}

const worker = new Worker(new URL('./report.worker.ts', import.meta.url), {
  type: 'module',
})

export function sendToWorker(event: string, payload: DataReportingParams): void {
  worker.postMessage({
    event,
    payload,
  })
}

export function getUrlParam(name: string): string | null {
  const urlParams = new URLSearchParams(window.location.search)
  return urlParams.get(name)
}

export function getAllUrlParams(): Record<string, string> {
  const params: Record<string, string> = {}
  const urlParams = new URLSearchParams(window.location.search)

  for (const [key, value] of urlParams.entries()) {
    params[key] = value
  }

  return params
}

export const routerBeforeEach = (to: any, from: any, next: any) => {
  // 离开页面：上报 from → to
  console.log('from', from, 'to', to)
  if (from.fullPath) {
    dataReporter.pageEnd()
  }

  // 新页面开始统计
  dataReporter.pageStart(to, from)

  next()
}

export const watchAdReportList = () => {
  const timer = ref()
  watch(
    () => adReportStore.getReportAdList,
    (v) => {
      if (timer.value) {
        clearTimeout(timer.value)
      }
      if (!v) return
      timer.value = setTimeout(() => {
        if (v.length < 30) {
          adReportStore.fetchAdReportAction(true)
        } else {
          adReportStore.fetchAdReportAction(false)
        }
      }, 3000)
    }
  )
}
