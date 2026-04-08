/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/main.ts
 * @Date: 2021-09-01 20:52:16
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-09-16 14:32:48
 * @Description:
 */
import { createApp } from 'vue'
import App from './App.vue'

import router, { setupRouter } from '/@/router'
import { setupStore } from '/@/store'
import { setupErrorHandle } from '/@/logics/error-handle'
import { Lazyload } from 'vant'
import uploader from './components/Uploader'
import VueLuckyCanvas from '@lucky-canvas/vue'
import { appStore } from './store/modules/app'
import 'video.js/dist/video-js.css'
// router-guard
import '/@/router/guard'
;(async () => {
  const app = createApp(App)
  app.use(Lazyload, {
    lazyComponent: true,
  })
  app.use(uploader)
  app.use(VueLuckyCanvas)
  // Configure routing
  setupRouter(app)

  // Configure vuex store
  setupStore(app)

  // Configure global error handling
  setupErrorHandle(app)
  // Mount when the route is ready
  // https://next.router.vuejs.org/api/#isready
  await router.isReady()
  app.mount('#app', true)
  if (import.meta.env.DEV) {
    window.__APP__ = app
  }
})()
// createApp(App).mount('#app')
