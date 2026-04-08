// report.worker.ts

import { DataReportingParams, ReportPayloadWorker } from './models'

let queue: DataReportingParams[] = []
let timer: ReturnType<typeof setTimeout> | null = null
let token: string | null = null

const MAX_BATCH = 30
const INTERVAL = 3000

// 对 iOS 禁用 AbortController（或延迟 abort）
const isIOS = /iPhone|iPad|iPod/i.test(self.navigator.userAgent)
// 重试逻辑
let retryCount = 0
const MAX_RETRY = 5
const BASE_DELAY = 1000 // 1s

let sending = false
const MAX_DELAY = 30_000
const FETCH_TIMEOUT = 8000

async function sendBatch() {
  if (sending) return
  if (queue.length === 0) return

  sending = true

  const data = [...queue]
  if (data.length === 0) {
    sending = false
    return
  }
  queue = []
  let controller: AbortController | null = null
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  if (!isIOS) {
    controller = new AbortController()
    timeoutId = setTimeout(() => controller?.abort(), FETCH_TIMEOUT)
  }
  try {
    const res = await fetch('/api/dataReport/batch', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        'X-Report-Batch-Size': String(data.length),
      },
      body: JSON.stringify(data),
      signal: controller?.signal,
    })

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    // ✅ 成功
    retryCount = 0
  } catch (err) {
    console.error('[report] 上报失败', err)

    // 放回队列（头部，保证顺序）
    queue.unshift(...data)

    if (retryCount >= MAX_RETRY) {
      console.warn('[report] 超过最大重试次数，丢弃本批数据')
      retryCount = 0
      sending = false
      return
    }

    retryCount++

    // 离线处理
    if (!self.navigator.onLine) {
      console.warn('[report] 离线，等待网络恢复')
      self.addEventListener(
        'online',
        () => {
          sendBatch()
        },
        { once: true }
      )
      sending = false
      return
    }

    const delay = Math.min(BASE_DELAY * Math.pow(2, retryCount), MAX_DELAY)

    setTimeout(() => {
      sendBatch()
    }, delay)
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
    sending = false
  }
}

self.onmessage = (e: MessageEvent<ReportPayloadWorker<DataReportingParams>>) => {
  // 数据上报
  if (e.data.event === 'report') {
    queue.push(e.data.payload)

    // 达到批量立即发送
    if (queue.length >= MAX_BATCH) {
      sendBatch()
      return
    }

    // 定时批量发送
    if (!timer) {
      timer = setTimeout(() => {
        sendBatch()
        timer = null
      }, INTERVAL)
    }
  }

  // 接收 token
  if (e.data.event === 'token') {
    token = e.data.payload?.token
  }
}
