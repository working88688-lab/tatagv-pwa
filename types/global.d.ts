/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/types/global.d.ts
 * @Date: 2021-09-01 22:00:45
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-06-24 20:24:31
 * @Description:
 */
import type {
  App,
  ComponentPublicInstance,
  FunctionalComponent,
  PropType as VuePropType,
} from 'vue'

declare global {
  const __APP_INFO__: {
    pkg: {
      name: string
      version: string
      dependencies: Recordable<string>
      devDependencies: Recordable<string>
    }
    lastBuildTime: string
  }
  interface Window {
    // Global vue app instance
    __APP__: App
    WebSDK?: {
      init?: (options: { appId: string; uid: string; channel: string; encryptedConfig: string }) => any
      setUid?: (uid: string) => any
      setChannel?: (channel: string) => any
      setContext?: (ctx: { uid?: string; channel?: string }) => any
      notifyPageLoad?: () => any
      flush?: () => Promise<any>
      track?: (params: { event: string; payload?: Record<string, any> }, endpointOverride?: string) => Promise<any>
      version?: string
    }
  }

  // vue
  type PropType<T> = VuePropType<T>

  export type Writable<T> = {
    -readonly [P in keyof T]: T[P]
  }

  type Nullable<T> = T | null
  type Recordable<T = any> = Record<string, T> | boolean
  type ReadonlyRecordable<T = any> = {
    readonly [key: string]: T
  }
  type Indexable<T = any> = {
    [key: string]: T
  }
  type DeepPartial<T> = {
    [P in keyof T]?: DeepPartial<T[P]>
  }
  type TimeoutHandle = ReturnType<typeof setTimeout>
  type IntervalHandle = ReturnType<typeof setInterval>

  interface ChangeEvent extends Event {
    target: HTMLInputElement
  }

  interface WheelEvent {
    path?: EventTarget[]
  }
  interface ImportMetaEnv extends ViteEnv {
    __: unknown
  }

  interface ViteEnv {
    VITE_PORT: number
    VITE_USE_MOCK: boolean
    VITE_USE_PWA: boolean
    VITE_PUBLIC_PATH: string
    VITE_PROXY: [string, string][]
    VITE_GLOB_APP_TITLE: string
    VITE_GLOB_APP_SHORT_NAME: string
    VITE_USE_CDN: boolean
    VITE_DROP_CONSOLE: boolean
    VITE_BUILD_COMPRESS: 'gzip' | 'brotli' | 'none'
    VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE: boolean
    VITE_LEGACY: boolean
    VITE_USE_IMAGEMIN: boolean
    VITE_GENERATE_UI: string
  }

  function parseInt(s: string | number, radix?: number): number

  function parseFloat(string: string | number): number

  interface BasicPageParams {
    page: number
    pageSize: number
  }
}

declare module 'vue' {
  export type JSXComponent<Props = any> =
    | { new (): ComponentPublicInstance<Props> }
    | FunctionalComponent<Props>
}
