import { Action, Module, Mutation, VuexModule, getModule } from 'vuex-module-decorators'
import { AdPlaceEnum } from '/@/enums/adEnum'
import type { AdStation, AdvertisementInfo } from '/@/models/ads'
import store from '/@/store'

import { createSessionStorage } from '/@/utils/cache'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'

import { useFetchAdList, useFetchAdStation } from '/@/apiFetchHooks/ads'
import { AdsManager } from '/@/class/adsManager'

const AD_CACHE_KEY = 'AD__CACHE__'

const SS = createSessionStorage()

const _cacheAds: AdvertisementInfo[] = SS.get(AD_CACHE_KEY, [])

const allPlace = [
  AdPlaceEnum.START,
  AdPlaceEnum.START_POP_UP,
  AdPlaceEnum.INDEX_POP_ICON,
  AdPlaceEnum.FLOATING_ICON_BOTTOM_RIGHT,
  AdPlaceEnum.TOP_BANNER,
  AdPlaceEnum.FULL_SCREEN,
  AdPlaceEnum.LONG_VIDEO_PAUSE,
  AdPlaceEnum.INSERT_IMAGE,
  AdPlaceEnum.TWO_COLUMN_WATERFALL_VERTICAL,
  AdPlaceEnum.THREE_COLUMN_WATERFALL_VERTICAL,
  AdPlaceEnum.ONE_COLUMN_WATERFALL_VERTICAL,
  AdPlaceEnum.PLAY_PAGE_THUMBNAIL,
  AdPlaceEnum.INSERT_ICON,
  AdPlaceEnum.OFFICIAL_BENEFITS_TEXT,
  AdPlaceEnum.APPLICATION_CENTER,
  AdPlaceEnum.MARQUEE_TEXT,
  AdPlaceEnum.DYNAMIC_APPLICATION_ICON,
  AdPlaceEnum.ANNOUNCEMENT_TEXT,
]

function generEmpayManagers() {
  return allPlace.reduce((acc, place) => {
    acc[place] = new AdsManager(place)
    return acc
  }, {} as Record<AdPlaceEnum, AdsManager>)
}

function generAdsManagers(
  ads: AdvertisementInfo[],
  managers: Record<AdPlaceEnum, AdsManager>
): Record<AdPlaceEnum, AdsManager> {
  return ads.reduce(
    (acc, ad) => {
      const manager = acc[ad.adPlace] ? acc[ad.adPlace] : new AdsManager(ad.adPlace)
      manager.addAd(ad)
      acc[ad.adPlace] = manager
      return acc
    },
    managers ? managers : ({} as Record<AdPlaceEnum, AdsManager>)
  )
}

const NAME = 'ads'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class Ad extends VuexModule {
  get getAdvertiseTypes() {
    return {
      dynamic: 3,
    }
  }
  private activityUrl: string = ''

  private adsManagers: Record<AdPlaceEnum, AdsManager> = _cacheAds?.length
    ? generAdsManagers(_cacheAds, generEmpayManagers())
    : generEmpayManagers()

  get getAdsManagers() {
    return this.adsManagers
  }

  private ads: AdvertisementInfo[] = []

  get getAds() {
    return this.ads
  }

  @Mutation
  commitAdsManagers(adsManagers: Record<AdPlaceEnum, AdsManager>) {
    this.adsManagers = adsManagers
  }

  @Mutation
  commitAds(ads: AdvertisementInfo[]) {
    this.ads = ads
  }

  get getactivityUrl() {
    return this.activityUrl
  }

  @Mutation
  commitActivityUrl(activityUrl: string) {
    this.activityUrl = activityUrl
  }

  private dynamicAdStations: AdStation[] = []

  get getDynamicAdStations() {
    return this.dynamicAdStations
  }

  @Mutation
  commitDynamicAdStations(dynamicAdStations: AdStation[]) {
    this.dynamicAdStations = dynamicAdStations
  }

  @Action
  async fetchAdStations(advertiseType?: number) {
    try {
      const result = await useFetchAdStation(advertiseType)
      if (advertiseType === 3) {
        this.commitDynamicAdStations(result ?? [])
      } else {
        // this.commitAdStations(result ?? [])
      }
    } catch (error) {
      console.log('fetchAdStations', error)
    }
  }

  @Action
  async fetchAdList() {
    const result = await useFetchAdList()

    this.commitAds(result ?? [])

    this.commitAdsManagers(generAdsManagers(result ?? [], generEmpayManagers()))
  }

  @Action
  async initAdInfos() {
    this.fetchAdList()
    this.fetchAdStations()
  }
}

export const adStore = getModule<Ad>(Ad)
