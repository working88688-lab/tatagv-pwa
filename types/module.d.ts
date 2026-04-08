/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/types/module.d.ts
 * @Date: 2021-09-01 22:00:45
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-16 20:20:53
 * @Description:
 */
/// <reference types="vite/client" />

declare module '*.vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

declare module 'moment/dist/locale/*' {
  import { LocaleSpecification } from 'moment'
  const locale: LocaleSpecification & ReadonlyRecordable
  export default locale
}
