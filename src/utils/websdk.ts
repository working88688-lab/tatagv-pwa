import { defHttp } from '/@/utils/http/axios'

type WebSdkInitOptions = {
  appId: string
  uid: string
  channel: string
  encryptedConfig: string
}

type WebSdkTrackParams = {
  event: string
  payload?: Record<string, any>
}

function getLocalStorageSafe(key: string): string {
  try {
    return String(localStorage.getItem(key) || '')
  } catch {
    return ''
  }
}

function setLocalStorageSafe(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // ignore
  }
}

export const WEB_SDK_CHANNEL_STORAGE_KEY = '__web_sdk_channel__'

export function setWebSdkChannelPersisted(channel: string) {
  setLocalStorageSafe(WEB_SDK_CHANNEL_STORAGE_KEY, String(channel || ''))
}

export function getWebSdkChannelPersisted(): string {
  return getLocalStorageSafe(WEB_SDK_CHANNEL_STORAGE_KEY)
}

export function getDefaultWebSdkAppId(): string {
  // 当前项目 dataReport 里 app_id 写死为 JHG-002，这里保持一致，便于后端聚合。
  // 若后续接入动态配置（如 bury_point.click_app_id），只需要替换这里的取值即可。
  return 'JHG-002'
}

async function fetchEncryptedConfig(): Promise<string> {
  // 注意：defHttp 会自动拼接 urlPrefix(通常为 /api)，所以这里不要写 /api 前缀。
  const data = await defHttp.post<string>({ url: '/clientsdkreport/event' })
  return String(data || '')
}

let initPromise: Promise<void> | null = null

export async function initWebSdkOnce(opts: { appId?: string; uid?: string; channel?: string } = {}) {
  if (initPromise) return initPromise
  initPromise = (async () => {
    try {
      const sdk = window.WebSDK
      if (!sdk || typeof sdk.init !== 'function') return

      const encryptedConfig = await fetchEncryptedConfig().catch(() => '')
      const resolvedChannel = opts.channel ?? getWebSdkChannelPersisted()
      const options: WebSdkInitOptions = {
        appId: String(opts.appId || getDefaultWebSdkAppId()),
        uid: String(opts.uid || ''),
        channel: String(resolvedChannel || ''),
        encryptedConfig,
      }

      sdk.init(options)
      if (typeof sdk.notifyPageLoad === 'function') {
        sdk.notifyPageLoad()
      }
    } catch {
      // ignore
    }
  })()
  return initPromise
}

export function setWebSdkUid(uid: string) {
  try {
    window.WebSDK?.setUid?.(String(uid || ''))
  } catch {
    // ignore
  }
}

export function setWebSdkChannel(channel: string) {
  setWebSdkChannelPersisted(channel)
  try {
    window.WebSDK?.setChannel?.(String(channel || ''))
  } catch {
    // ignore
  }
}

export async function trackWebSdkEvent(event: string, payload: Record<string, any> = {}) {
  try {
    await initWebSdkOnce()
    const sdk = window.WebSDK
    if (!sdk || typeof sdk.track !== 'function') return

    const params: WebSdkTrackParams = {
      event: String(event || ''),
      payload: payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {},
    }

    // `track` 返回 Promise，但这里不阻塞业务流程
    void sdk.track(params)
  } catch {
    // ignore
  }
}

