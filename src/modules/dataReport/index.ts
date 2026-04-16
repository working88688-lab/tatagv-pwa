import { pageMap, videoBehaviorMap } from './map'
import { DataReportingParams } from './models'
import { getBaseReq, getUrlParam, sendToWorker } from './utils'
import { trackWebSdkEvent } from '/@/utils/websdk'
import { AdvertisementInfo } from '/@/models/ads'
import { VideoType } from '/@/models/video'
import { VideoDetailType } from '/@/models/video/play'

function reportPageView({
  currentKey,
  currentName,
  referrerKey,
  referrerName,
}: {
  currentKey: string
  currentName: string
  referrerKey: string
  referrerName: string
}) {
  useDataReporting({
    event: 'app_page_view',
    user_type: 'normal',
    page_load_time: 0,

    page_key: currentKey,
    page_name: currentName,

    referrer_page_key: referrerKey,
    referrer_page_name: referrerName,

    current_page_key: currentKey,
    current_page_name: currentName,
  })
}

function reportPageLifecycle(name: string, status: 'show' | 'hide') {
  const pageName = pageMap[name] || `未知页面-${name}`
  useDataReporting({
    event: 'page_lifecycle',
    lifecycle_status: status,
    page_key: name,
    page_name: pageName,
  })
}

const isClickable = (el: HTMLElement) => {
  if (!el) return false

  // 自定义可追踪元素
  if (el.hasAttribute('data-track')) return true

  const tag = el.tagName.toLowerCase()
  // TODO 这里有问题，需要优化。不行就放开

  // 明确可点击元素
  const clickableTags = new Set([
    'button',
    'a',
    'input',
    'img',
    'video',
    'audio',
    'select',
    'textarea',
    'label',
    'canvas',
    'svg',
  ])
  if (clickableTags.has(tag)) return true

  // 带有 role=button
  if (el.getAttribute('role') === 'button') return true

  // 有点击事件绑定（Vue 运行环境）
  // @ts-ignore
  if (typeof el.onclick === 'function') return true
  // 明确不可点击上报的元素类
  const disableCalsses = ['close']
  if (disableCalsses.some((cls) => el.classList.contains(cls))) {
    return false
  }
  // ② Vant / UI 库按钮、Cell、List-item 类名判断
  const clickableClasses = [
    'van-button',
    'van-cell',
    'van-cell__title',
    'van-icon',
    'van-tab',
    'van-nav-bar__left',
    'van-nav-bar__right',
  ]
  if (clickableClasses.some((cls) => el.classList.contains(cls))) {
    return true
  }

  // cursor:pointer
  const style = window.getComputedStyle(el)
  if (style.cursor === 'pointer') return true

  return false
}

const findClickableElement = (el: HTMLElement) => {
  let depth = 0
  let cur: HTMLElement | null = el

  while (cur && depth < 5) {
    if (isClickable(cur)) return cur
    cur = cur.parentElement
    depth++
  }

  return null
}

class DataReporter {
  startTime = 0
  timer: NodeJS.Timeout | null = null

  currentKey = ''
  currentName = ''

  referrerKey = ''
  referrerName = ''

  interval = 10 * 60 * 1000 // 10 分钟

  constructor() {
    this.initClickListener()
  }
  lastClick = 0
  throttle = 300

  initClickListener() {
    document.addEventListener('click', this.handleClick, true)
    console.log('👀 全局点击监听已启动')
  }
  handleClick = (e: any) => {
    const now = Date.now()
    if (now - this.lastClick < this.throttle) return // 节流
    this.lastClick = now

    const target = e.target as HTMLElement
    // 向上寻找可点击元素（最多 5 层）
    const clickable = findClickableElement(target)
    if (!clickable) return
    if (!target) return
    this.pageClick({
      event: 'page_click',
      e,
    })
  }
  pageStart(to: any, from: any) {
    // referrer = from
    this.referrerKey = from?.name ?? ''
    this.referrerName = pageMap[from?.name] || ''

    // current = to
    this.currentKey = to.name
    this.currentName = pageMap[to.name] || `未知页面-${to.name}`

    this.startTime = Date.now()
    this.startInterval()

    // 上报展示日志
    reportPageView({
      currentKey: this.currentKey,
      currentName: this.currentName,
      referrerKey: this.referrerKey,
      referrerName: this.referrerName,
    })
  }

  startInterval() {
    this.clearInterval()

    this.timer = setInterval(() => {
      this.pageLifecycle(this.interval, true)
      this.startTime = Date.now()
    }, this.interval)
  }

  clearInterval() {
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  }

  pageEnd() {
    if (!this.startTime) return

    const duration = Date.now() - this.startTime
    if (duration > 0) {
      this.pageLifecycle(duration, false)
    }

    this.startTime = 0
    this.clearInterval()
  }

  pageLifecycle(duration: number, isInterval: boolean) {
    const name = this.currentKey
    const seconds = Math.round(duration / 1000)

    // 页面存活日志
    reportPageLifecycle(name, isInterval ? 'show' : 'hide')
  }

  pageClick(params: DataReportingParams) {
    const paylod = {
      page_key: this.currentKey,
      page_name: this.currentName,
      ...params,
    }
    useDataReporting(paylod)
  }

  // 视频事件
  videoEvent(params: Partial<DataReportingParams> & { video?: VideoDetailType | VideoType }) {
    if (!params.video) return
    const videoDuration = params.video.playTime ?? 0 // 视频总时长 playTime没有就读取params.video.duration
    const playDuration = Math.round(params.play_duration || 0)
    const playProgress =
      videoDuration && params.play_duration
        ? Math.round((params.play_duration / videoDuration) * 100)
        : 0
    console.log('videoEvent', params, playDuration, playProgress)
    const paylod = {
      event: params.video_event || 'video_event',
      page_key: this.currentKey,
      page_name: this.currentName,
      video_id: String(params.video.videoId),
      video_title: params.video.title,
      video_type_id: params.video.videoType as unknown as string,
      video_type_name: (params.video.videoType as unknown as string) ?? '未知视频类型',
      video_tag_key: params.video.tagTitles.toString(),
      video_tag_name: params.video.tagTitles.toString(),
      video_duration: videoDuration,
      play_duration: playDuration, // 播放时长
      play_progress: playProgress, // 播放进度
      video_behavior_key: params.video_behavior_key, // 行为
      video_behavior_name: videoBehaviorMap[params.video_behavior_key ?? 'show'] ?? '未知行为',
      ...params,
    }
    if (paylod.video) {
      delete paylod.video
    }
    useDataReporting(paylod)
  }
  navigateEvent(params: DataReportingParams) {
    const paylod = {
      page_key: this.currentKey,
      page_name: this.currentName,
      ...params,
    }
    useDataReporting(paylod)
  }
  // 广告数据上报
  adEvent(params: DataReportingParams & { ad: AdvertisementInfo }) {
    const { ad: _ignore, ...rest } = params // 解构排除 ad
    const paylod = {
      page_key: this.currentKey,
      page_name: this.currentName,
      ad_id: String(params.ad.id),
      ad_slot_key: params.ad.adPlace,
      ad_slot_name: params.ad.adPlace,
      creative_id: '',
      ad_type: params.ad.adPlace,
      ...rest,
    }
    useDataReporting(paylod)
  }

  // 关键词数据上报
  keywordEvent(params: DataReportingParams) {
    const paylod = {
      page_key: this.currentKey,
      page_name: this.currentName,
      ...params,
    }
    useDataReporting(paylod)
  }
}

/**
 * @description: 数据上报-发送到worker-单条
 * @param {*}
 * @return {*}
 */
export const useDataReporting = (params: DataReportingParams) => {
  const baseReq = getBaseReq(params)
  sendToWorker('report', { ...baseReq, ...params })
  // 同步一份到 WebSDK（不阻塞，不影响现有上报链路）
  try {
    const merged = { ...baseReq, ...params }
    // 不把 SDK 关心的字段重复塞进 payload，保持 payload 更“业务化”
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { event, event_id, app_id, channel, client_ts, device, device_id, sid, uid, user_agent, ...payload } =
      merged as any
    void trackWebSdkEvent(params.event, payload)
  } catch {
    // ignore
  }
}

export const appInstallReport = () => {
  // app_install 数据上报
  const app_install = localStorage.getItem('app_install')
  if (!app_install) {
    useDataReporting({
      event: 'app_install',
      trace_id: getUrlParam('traceId') || getUrlParam('trace_id') || '',
    })
    localStorage.setItem('app_install', '1')
  }
}
appInstallReport()

window.addEventListener('beforeunload', () => {
  dataReporter.pageEnd()
})

export const dataReporter = new DataReporter()
