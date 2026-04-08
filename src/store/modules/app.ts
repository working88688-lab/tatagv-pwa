/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/store/modules/app.ts
 * @Date: 2021-09-04 16:08:53
 */
import { Action, Module, Mutation, VuexModule, getModule } from 'vuex-module-decorators'
import store from '/@/store'

import type { UserAssets, UserInfo } from '/@/models/sys/userModel'

import type { SysAnnouncementType, SysHomePageActivityType } from '/@/models/sys/announcement'
import type { VideoType } from '/@/models/video'

import {
  TOKEN_KEY,
  USER_INFO_KEY,
  USER_SHORT_VIDEO_HISTORY_KEY,
  USER_VIDEO_HISTORY_KEY,
} from '/@/enums/cacheEnum'

import router from '/@/router'
import { getAuthCache, setAuthCache } from '/@/utils/auth/index'
import { createLocalStorage, createSessionStorage } from '/@/utils/cache'
import { Persistent } from '/@/utils/cache/persistent'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'

import { Toast } from 'vant'
import { toRaw } from 'vue'
import { filesStore } from './files'
import { useFetchUpdateUserInfo, useFetchUserAssets } from '/@/apiFetchHooks/sys/account'
import { useFetchAppActivity, useFetchAppAnnouncement } from '/@/apiFetchHooks/sys/sys'
import { useFetchBuyVideo } from '/@/apiFetchHooks/sys/tran'
import { MinePageEnum } from '/@/enums/pageEnum'
import { UserCinemaVIPStatus, UserVipStatus } from '/@/enums/roleEnum'
import { getFileMD5Path } from '/@/utils'
import { createDeviceId } from '/@/utils/uuid'

import { aiEntranceConfig } from '/@/apiFetchHooks/ai'
import { useReportStartPageClose } from '/@/apiFetchHooks/eventTrace'
import { useFetchCustomer } from '/@/apiFetchHooks/sys/customer'
import { ShareGradeBadeModel } from '/@/models/shareGrade'

const LS = createLocalStorage()

const SS = createSessionStorage()

const IS_VIEW_START_PAGE_CACHE = 'IS__VIEW__START__PAGE__CACHE__'

const UUID_CACHE = 'U__U__I__D__CACHE__'

const uuid = LS.get(UUID_CACHE, createDeviceId())

LS.set(UUID_CACHE, uuid)

const NAME = 'app'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class App extends VuexModule {
  private actionNumbers: ShareGradeBadeModel = {} as ShareGradeBadeModel

  get getActionNumbers() {
    return this.actionNumbers
  }

  private permission: boolean = false

  get getPermission() {
    return this.permission
  }

  @Mutation
  commitChangeActionNumbers(data: ShareGradeBadeModel) {
    this.actionNumbers = data
  }

  @Mutation
  commitPermission(v: boolean) {
    this.permission = v
  }

  private permissionTip: { show: boolean; text: string; msg?: string } = { show: false, text: '' }

  get getPermissionTip() {
    return this.permissionTip
  }

  @Mutation
  commitPermissionTip(v: { show: boolean; text: string; msg?: string }) {
    this.permissionTip = v
  }

  private exclusiveTabSwipeable: boolean = true

  get getExclusiveTabSwipeable() {
    return this.exclusiveTabSwipeable
  }

  @Mutation
  commitChangeExclusiveTabSwipeable(v: boolean) {
    this.exclusiveTabSwipeable = v
  }

  /** 是否需要绑定手机号 */
  get getIsNeedBindMobile() {
    if (
      (!!this.getUserAssets.bala || !!this.getUserAssets.gold || this.getUserIsVipStatus) &&
      !this.getUserInfoState.account
    ) {
      return true
    }
    return false
  }

  /** 唯一id */
  private deviceId: string = uuid

  /** 唯一id */
  get getDeviceId() {
    return this.deviceId
  }

  /** 用户信息 */
  private userInfoState: UserInfo | null = getAuthCache<UserInfo>(USER_INFO_KEY) ?? null

  /** token */
  private tokenState = getAuthCache<string>(TOKEN_KEY) ?? ''

  private baseImageDomain = getAuthCache<UserInfo>(USER_INFO_KEY)?.imgDomain ?? ''

  private searchHistory: Array<any> = JSON.parse(localStorage.getItem('searchHistory') || '[]')

  private myBlind: Array<any> = JSON.parse(localStorage.getItem('myBlind') || '[]')

  private attentionRefresh = { userId: 0, t: 0 }

  private subscritopic = 0

  private pointStatus = true

  /** 获取探索红点状态 */

  get getPointStatus() {
    return this.pointStatus
  }

  @Mutation
  commitPointStatus(status: boolean) {
    this.pointStatus = status
  }

  /** 获取搜索历史 */
  get getSearchHistory() {
    return this.searchHistory
  }

  /** 获取我的盲盒 */
  get getMyBlind() {
    return this.myBlind
  }

  get getSubscritopic() {
    return this.subscritopic
  }
  /** 获取是否刷新 */
  get getAttentionRefresh() {
    return this.attentionRefresh
  }

  /** 获取用户信息 */
  get getUserInfoState(): UserInfo {
    return this.userInfoState || getAuthCache<UserInfo>(USER_INFO_KEY) || {}
  }

  /** 获取用户token */
  get getTokenState(): string {
    return this.tokenState || getAuthCache<string>(TOKEN_KEY)
  }

  /** 图片域名 */
  get getBaseImageDomain(): string {
    return this.baseImageDomain
  }

  /** 是否已经登录 */
  get getIsLogined(): boolean {
    return !!this.getTokenState
  }

  /**
   * @description: 用户是否vip
   */
  get getUserIsVipStatus(): boolean {
    return this.getUserInfoState.vipType > 0
    // if (!this.getUserInfoState) return false
    // if (!this.getUserInfoState.expiredVip) return false
    // const expiredVipTimer = new Date(this.getUserInfoState.expiredVip).getTime()
    // const nowTime = Date.now()
    // return expiredVipTimer > nowTime
  }

  /**
   * @description: 用户是否是SVIP
   */
  get getUserIsSVIPStatus(): boolean {
    return this.getUserInfoState.vipType === UserVipStatus.永久卡
  }

  /**
   * @description: 用户是否是人人影院VIP
   */
  get getUserIsCinemaVIPStatus(): boolean {
    return this.getUserInfoState.cinemaVipType === UserCinemaVIPStatus.影院终身卡
  }

  /** 更新搜索历史 */
  @Mutation
  commitSearchHistory(info: any): void {
    if (!this.searchHistory.includes(info)) {
      this.searchHistory.push(info)
    }
    if (info === '_$clear$_') {
      this.searchHistory = []
    }
    localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory))
  }

  /** 更新我的盲盒 */
  @Mutation
  commitMyBlind(info: any): void {
    if (this.myBlind.length < 8) {
      this.myBlind.push(info)
    } else {
      this.myBlind = []
    }
    localStorage.setItem('myBlind', JSON.stringify(this.myBlind))
  }

  /** 更新话题追踪 */
  @Mutation
  commitSubscritopic(): void {
    this.subscritopic++
  }
  @Mutation
  commitAttentionRefresh(userId: number): void {
    const t = new Date().getTime()
    this.attentionRefresh = { userId, t }
  }

  /** 更新用户信息 */
  @Mutation
  commitUserInfoState(info: UserInfo): void {
    this.userInfoState = info
    this.baseImageDomain = info.imgDomain
    setAuthCache(USER_INFO_KEY, info)
  }

  /** 重置信息 */
  @Mutation
  commitResetState(): void {
    this.userInfoState = null
    this.tokenState = ''
  }

  /** 设置用户信息 */
  @Mutation
  commitTokenState(info: string): void {
    this.tokenState = info
    setAuthCache(TOKEN_KEY, info)
  }

  /**
   * @description: 更新用户基本信息
   */
  @Action
  async updateUserBaseInfo(t = true) {
    const { run, data } = useFetchUpdateUserInfo()

    await run(t ? { userId: this.getUserInfoState.userId } : undefined)
    if (data.value) {
      this.commitUserInfoState(data.value)
    }
    if (!t) {
      router.replace({
        name: MinePageEnum.name,
      })
    }
  }
  // async updateUserBaseInfo() {
  //   const { run, data } = useFetchUpdateUserInfo()
  //   await run({ userId: this.getUserInfoState.userId })
  //   if (data.value) {
  //     this.commitUserInfoState(data.value)
  //   }
  // }

  /** 用户资产 */
  private assets: UserAssets = {
    bala: 0,
    gold: 0,
  }

  get getUserAssets(): UserAssets {
    return this.assets
  }

  @Mutation
  commitUserAssets(assets: UserAssets): void {
    this.assets = assets
  }

  /**
   * @description: 获取用户资产
   */
  @Action
  async fetchUserAssetsInfo() {
    const { run } = useFetchUserAssets()
    return run().then((assets) => {
      if (assets) {
        this.commitUserAssets(assets)
      }
    })
  }

  /**
   * @description: 聊天信息发送成功后,扣除钻石
   * @param {*}
   * @return {*}
   */
  @Action
  updateUserAssetsInfo(num: number) {
    const cv = { ...toRaw(this.getUserAssets) }
    cv.gold = this.getUserAssets.gold - num
    this.commitUserAssets(cv)
  }

  /** 用户观看视频历史记录 */
  private videoHistory: { video: VideoType; time: number }[] = LS.get(USER_VIDEO_HISTORY_KEY, [])
  private shortVideoHistory: { video: VideoType }[] = LS.get(USER_SHORT_VIDEO_HISTORY_KEY, [])

  get getUserVideoHistory() {
    return this.videoHistory
  }

  get getUserShortVideoHistory() {
    return this.shortVideoHistory
  }

  @Mutation
  commitUserVideoHistory(videos: { video: VideoType; time: number }[]): void {
    this.videoHistory = videos
  }

  @Mutation
  commitUserShortVideoHistory(videos: { video: VideoType }[]): void {
    this.shortVideoHistory = videos
  }
  /**
   * @description: 保存用户观看历史
   */
  @Action
  cacheUserVideoHistory(videos: { video: VideoType; time: number }) {
    const history = LS.get(USER_VIDEO_HISTORY_KEY, []) as { video: VideoType; time: number }[]
    const filitered = history.filter((item) => item.video.videoId !== videos.video.videoId)
    // @ts-ignore
    filitered.unshift(videos)
    LS.set(USER_VIDEO_HISTORY_KEY, filitered)
    this.commitUserVideoHistory(filitered)
  }
  @Action
  cacheUserShortVideoHistory(videos: { video: VideoType }) {
    const history = LS.get(USER_SHORT_VIDEO_HISTORY_KEY, []) as { video: VideoType }[]
    const filitered = history.filter((item) => item.video.videoId !== videos.video.videoId)
    // @ts-ignore
    filitered.unshift(videos)
    LS.set(USER_SHORT_VIDEO_HISTORY_KEY, filitered)
    this.commitUserShortVideoHistory(filitered)
  }
  /** 删除观看历史 */
  @Action
  delUserVideoHistory(videoId: number) {
    const history = LS.get(USER_VIDEO_HISTORY_KEY, []) as { video: VideoType; time: number }[]
    const filitered = history.filter((item) => item.video.videoId !== videoId)
    // @ts-ignore
    LS.set(USER_VIDEO_HISTORY_KEY, filitered)
    this.commitUserVideoHistory(filitered)
  }
  @Action
  delUserShortVideoHistory(videoId: number) {
    const history = LS.get(USER_SHORT_VIDEO_HISTORY_KEY, []) as { video: VideoType }[]
    const filitered = history.filter((item) => item.video.videoId !== videoId)
    // @ts-ignore
    LS.set(USER_SHORT_VIDEO_HISTORY_KEY, filitered)
    this.commitUserShortVideoHistory(filitered)
  }

  /**
   * @description: 购买视频
   */
  @Action
  async fetchTranBuyVideo(params: { brush?: boolean; videoId: number }) {
    Toast.loading({
      message: '购买视频ing...',
      forbidClick: true,
    })
    const { run, data } = useFetchBuyVideo()

    await run(params)
    this.fetchUserAssetsInfo()
    if (data.value) {
      Toast.success({
        message: '购买成功',
      })
    }
    return data.value
  }

  /** 保持状态的页面 */
  private keepAlivePages: string[] = []

  get getkeepAlivePages() {
    return this.keepAlivePages
  }

  @Mutation
  commitKeepAlivePages(pages: string[]) {
    this.keepAlivePages = pages
  }

  @Action
  createKeepAlivePages() {
    const includes: string[] = []
    const routers = router.getRoutes()
    routers.forEach(({ name, meta }) => {
      if (meta?.keepAlive) {
        includes.push(name as string)
      }
    })

    this.commitKeepAlivePages(includes)
  }

  private isViewStartPage: boolean = SS.get(IS_VIEW_START_PAGE_CACHE, true)

  get getIsViewStartPage() {
    return this.isViewStartPage
  }

  @Mutation
  commitChangeIsViewStartPage(r: boolean) {
    SS.set(IS_VIEW_START_PAGE_CACHE, r)
    this.isViewStartPage = r
  }

  @Action
  updateIsViewStartPage(is: boolean) {
    this.commitChangeIsViewStartPage(is)
    useReportStartPageClose()
  }

  private isViewGoldCoinTip: boolean = false

  get getIsViewGoldCoinTip() {
    return this.isViewGoldCoinTip
  }

  @Mutation
  commitChangeIsViewGoldCoinTip(v: boolean) {
    this.isViewGoldCoinTip = v
  }

  private showSVIPCoinConfirm: boolean = false

  private SVIPCoinConfirmCoinPrice: number = 0

  get checkShowSVIPCoinConfirm() {
    return this.showSVIPCoinConfirm
  }

  get getSVIPCoinConfirmCoinPrice() {
    return this.SVIPCoinConfirmCoinPrice
  }

  @Mutation
  commitChangeShowSVIPCoinConfirm(payload?: { showConfirm: boolean; coinPrice: number }) {
    this.SVIPCoinConfirmCoinPrice = payload?.coinPrice ?? 0
    this.showSVIPCoinConfirm = payload?.showConfirm ?? false
  }

  private vipTipTitles: string = '本视频需要开通VIP观看'

  get getVipTipTitles() {
    return this.vipTipTitles
  }

  @Mutation
  commitChangeVipTipTitles(value: string) {
    this.vipTipTitles = value
  }

  @Action
  resetVipTipTitles() {
    this.commitChangeVipTipTitles('本视频需要开通VIP观看')
  }

  private isViewVipTip: boolean = false

  private isJumpType: boolean = false

  get getIsViewVipTip() {
    return this.isViewVipTip
  }

  get getTipJumpType() {
    return this.isJumpType
  }
  @Mutation
  commitChangeIsViewVipTip(t: { v: boolean; r: boolean; t?: string }) {
    if (t) {
      this.vipTipTitles = t.t || this.vipTipTitles
    }
    this.isViewVipTip = t.v
    this.isJumpType = t.r
  }

  private isViewAnnouncement: boolean = false

  get getIsViewAnnouncement() {
    return this.isViewAnnouncement
  }

  @Mutation
  commitChangeIsViewAnnouncement(v: boolean) {
    this.isViewAnnouncement = v
  }

  private announcement: SysAnnouncementType | null = null

  private activitys: SysHomePageActivityType[] = []

  private fixedActivity: SysHomePageActivityType | null = null

  get getAnnouncement() {
    return this.announcement
  }

  get getAcitivtys() {
    return this.activitys
  }

  get getFixedActivity() {
    return this.fixedActivity
  }

  @Mutation
  commitAnnouncement(ann: SysAnnouncementType) {
    this.announcement = ann
  }

  @Mutation
  commitActivitys(list: SysHomePageActivityType[]) {
    this.activitys = list
  }

  @Mutation
  commitFixedActivity(ac: SysHomePageActivityType) {
    this.fixedActivity = ac
  }

  /**
   * @description: 拉取公告信息
   * @param {*}
   * @return {*}
   */
  @Action
  initAppAnnouncement() {
    this.initAppAnnouncement1()
    this.initAppAnnouncement2()
  }

  @Action
  async initAppAnnouncement1() {
    const { run } = useFetchAppAnnouncement()
    const ann = await run()
    if (!ann) return
    this.commitAnnouncement(ann)
    this.commitChangeIsViewAnnouncement(true)
  }

  @Action
  async initAppAnnouncement2() {
    const { run } = useFetchAppActivity()
    const activitys = await run()
    if (!activitys?.length) return

    this.commitActivitys(activitys.filter((item) => item.type === 1))
    const act = activitys.find((a) => a.type === 2)
    if (act) {
      this.commitFixedActivity(act)
    }
    this.commitChangeIsViewAnnouncement(true)
    if (!this.getBaseImageDomain) return
    activitys.forEach((act) => {
      const key = getFileMD5Path(act.altPicture)
      filesStore.fetchFile({
        key,
        src: `${this.getBaseImageDomain}${act.altPicture}`,
        crop: false,
      })
    })
  }

  /**
   * @description 应用中心
   */
  private appCenter: SysAnnouncementType | any = null

  get getAppCenter() {
    return this.appCenter
  }

  @Mutation
  commitAppCenter(appCenter: SysAnnouncementType | any) {
    this.appCenter = appCenter
  }

  @Action
  async actionAppCenter() {
    const { run } = useFetchAppAnnouncement()
    const data = await run()
    this.commitAppCenter(data)
  }

  /**
   * @description: 清除所有设置
   */
  @Action
  async resumeAllState() {
    Persistent.clearAll()
    this.commitResetState()
    const uuid = LS.get(UUID_CACHE, createDeviceId())
    LS.clear()
    SS.clear()
    LS.set(UUID_CACHE, uuid)
    // @ts-ignore
    window.location = '/'
  }

  //// 长视频分享
  private videoItem: any = null

  get getSharePopVideoItem() {
    return this.videoItem
  }

  @Mutation
  commitShareVideo(v: any) {
    this.videoItem = v
  }

  /// 短视频分享
  private shortvideoItem: any = null

  get getShortVideoSharePopVideoItem() {
    return this.shortvideoItem
  }

  @Mutation
  commitShortVideoShareVideo(v: any) {
    this.shortvideoItem = v
  }

  /// 分享链接
  private shareurl: string = ''

  get getShareUrl() {
    return this.shareurl
  }

  @Mutation
  commitShareUrl(v: string) {
    this.shareurl = v
  }

  private customerUrl: string = ''

  get getcustomerUrl() {
    return this.customerUrl
  }

  @Mutation
  commitCustomerUrl(url: string) {
    this.customerUrl = url
  }
  @Action
  async initCustomerUrl() {
    const { run } = useFetchCustomer()
    const data = await run()
    if (data?.signUrl) {
      this.commitCustomerUrl(data?.signUrl)
    }
  }

  /**
   * @description ai配置
   */
  private aiEntranceConfig: any = null

  get getAiEntranceConfig() {
    return this.aiEntranceConfig
  }

  @Mutation
  commitAiEntranceConfig(aiEntranceConfig: any) {
    this.aiEntranceConfig = aiEntranceConfig
  }

  @Action
  async actionAiEntranceConfig() {
    const { data } = await aiEntranceConfig()
    this.commitAiEntranceConfig(data)
  }

  /// AI视频链接
  private aiplayPath: string = ''

  get getAICurrentPlayPath() {
    return this.aiplayPath
  }

  @Mutation
  commitCurrentAIPlayPath(v: string) {
    this.aiplayPath = v
  }
}

export const appStore = getModule<App>(App)
