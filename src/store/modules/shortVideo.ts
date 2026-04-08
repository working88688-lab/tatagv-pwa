/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/store/modules/shortVideo.ts
 * @Date: 2022-10-19 16:08:39
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-23 21:55:03
 * @Description:
 */
import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'
import store from '/@/store'

import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import { VideoType } from '/@/models/video'
import { useFetchAddStatisticsTimes } from '/@/apiFetchHooks/sys/play'

// import { unref } from 'vue'

const NAME = 'shortVideo'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class shortVideo extends VuexModule {
  private teleportToElementIdPrefix_ = ``

  get teleportToElementIdPrefix() {
    return this.teleportToElementIdPrefix_
  }

  @Mutation
  commentTeleportToElementIdPrefix(prefix: string) {
    this.teleportToElementIdPrefix_ = prefix
  }

  @Action
  updateTeleportToElementIdPrefix(prefix: string) {
    this.commentTeleportToElementIdPrefix(prefix)
  }

  get teleportToElementIdContext() {
    return `teloport-to-short-player-element-vid-`
  }

  private muted_ = true

  get muted() {
    return this.muted_
  }

  @Mutation
  commitMuted() {
    this.muted_ = false
  }

  @Action
  changeMuted() {
    this.commitMuted()
  }

  private needPause_ = false

  get needPause() {
    return this.needPause_
  }

  @Mutation
  commitNeedPause(pause: boolean) {
    this.needPause_ = pause
  }

  @Action
  updateNeedPause(pause: boolean) {
    this.commitNeedPause(pause)
  }

  private currentPlayVideo_ = undefined as unknown as VideoType

  get currentPlayVideo() {
    return this.currentPlayVideo_
  }

  @Mutation
  commitCurrentPlayVideo(video: VideoType) {
    this.currentPlayVideo_ = video
  }

  @Action
  updateCurrentPlayVideo(video: VideoType) {
    this.commitCurrentPlayVideo(video)
    this.commitTryWatchEndVideoId(0)
    this.commitAddHistoryed(false)
  }

  private canwatch_ = false

  get canwatch() {
    return this.canwatch_
  }

  @Mutation
  commitCanwatch(canwatch: boolean) {
    this.canwatch_ = canwatch
  }

  @Action
  updateCanwatch(canwatch: boolean) {
    this.commitCanwatch(canwatch)
  }

  get teleportTo() {
    return this.currentPlayVideo
      ? `#${this.teleportToElementIdPrefix}${this.teleportToElementIdContext}${this.currentPlayVideo.videoId}`
      : `#${this.teleportToElementIdPrefix}${this.teleportToElementIdContext}`
  }

  get teleportDisabled() {
    return (
      this.teleportTo === `#${this.teleportToElementIdPrefix}${this.teleportToElementIdContext}`
    )
  }

  @Action
  addWatchHistory() {
    this.commitAddHistoryed(true)
    const { run } = useFetchAddStatisticsTimes()

    run({
      lookType: this.currentPlayVideo.videoType === 2 ? 3 : 2,
      duration: 5,
      progress: 5,
      videoId: this.currentPlayVideo.videoId,
    })
  }

  private addHistoryed_ = false

  get addHistoryed() {
    return this.addHistoryed_
  }

  @Mutation
  commitAddHistoryed(added: boolean) {
    this.addHistoryed_ = added
  }

  // @Action
  // updateAddHistoryed(){

  // }

  private tryWatchEndVideoId_ = 0

  get tryWatchEndVideoId() {
    return this.tryWatchEndVideoId_
  }

  @Mutation
  commitTryWatchEndVideoId(id: number) {
    this.tryWatchEndVideoId_ = id
  }

  @Action
  updateTryWatchEndVideoId(id: number) {
    this.commitTryWatchEndVideoId(id)
  }
}

export const shortVideoStore = getModule<shortVideo>(shortVideo)
