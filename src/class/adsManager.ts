import { random } from 'lodash-es'
import { AdPlaceEnum } from '../enums/adEnum'
import { AdvertisementInfo } from '../models/ads'

export class AdsManager {
  readonly adPlace: AdPlaceEnum

  // 广告列表
  private ads: AdvertisementInfo[] = []

  // 所有的广告权重列表
  private get adWeights() {
    return this.ads.map(({ importanceNum }) => importanceNum)
  }

  // 当前广告位所有广告的权重的总和
  private get weightSum() {
    return this.adWeights.reduce((acc, importanceNum) => acc + importanceNum, 0)
  }

  // 按照权重排序的广告列表
  // 如果用列表,就用这个属性就好了, 权重按照从大到小排序的
  get weightSortedAds() {
    return this.ads.sort((a, b) => b.importanceNum - a.importanceNum)
  }

  // 当前广告位的插入间隔数(从后端返回的广告列表中, 当前广告位的第一个广告的属性上取的)
  get insertIntervalsNum() {
    return this.ads.length ? this.ads[0].insertIntervalsNum : 0
  }

  get hasAds() {
    return this.ads.length > 0
  }

  addAd(ad: AdvertisementInfo) {
    const isIncluded = this.ads.map(({ id }) => id).includes(ad.id)
    if (isIncluded) return
    this.ads.push(ad)
    this.updateAdsWeigehtSum()
  }

  // 按照权重随机获取一个广告
  getAdByWeightRandom() {
    const randomWeight = random(0, this.weightSum)
    return this.ads.find(({ weightSum }) => weightSum >= randomWeight)
  }

  // 按照权重随机获取多个广告
  // 如果用列表,就用这个方法就好了, 权重按照从大到小排序的
  // count: 需要获取的广告数量 如果 大于当前广告位数量的总数, 则返回当前广告位所有的广告
  getAdsByWeightRandom(count: number) {
    const list: AdvertisementInfo[] = []

    if (count >= this.ads.length) {
      return this.ads
    }

    while (list.length < count) {
      const ad = this.getAdByWeightRandom()
      const findIndex = list.findIndex((item) => item.id === ad?.id)
      if (findIndex === -1 && ad) {
        list.push(ad)
      }
    }
    return list
  }

  // 每次广告列表新增一个广告的时候, 都要重新计算各自的权重
  // 内部方法 不用理会
  private updateAdsWeigehtSum() {
    this.ads.forEach((ad, index) => {
      const weights = this.adWeights.slice(0, index + 1)
      const weigetSum = weights.reduce((a, b) => a + b, 0)
      ad.weightSum = weigetSum
    })
  }

  /**
   * 根据站点 ID 获取对应的广告列表
   * @param stationId - 站点 ID
   * @returns 匹配到的广告信息数组
   */
  getAdsByStationId(stationId: number): AdvertisementInfo[] {
    return this.ads.filter((ad) => ad.stations.some((station) => station.stationId === stationId))
  }

  /**
   * 判断指定位置是否需要渲染广告
   * @param idx - 当前渲染位置的索引（从 0 开始）
   * @param insertIntervalsNum - 广告插入的间隔（可选），必须 > 0；不传则使用默认间隔 this.insertIntervalsNum
   * @returns 是否在该位置渲染广告
   * @throws 当 insertIntervalsNum 参数小于等于 0 时抛出错误
   */
  isRenderAd(idx: number, insertIntervalsNum?: number) {
    // 断言：如果传入了 insertIntervalsNum 参数，必须大于0
    if (insertIntervalsNum !== undefined && insertIntervalsNum <= 0) {
      throw new Error('insertIntervalsNum 必须大于0')
    }

    if (this.ads.length === 0) return false

    return (idx + 1) % (insertIntervalsNum ?? this.insertIntervalsNum) === 0
  }

  /**
   * 累积权重计算器
   */
  private readonly cumulativeWeights: number[] = []

  /**
   * 二分查找
   * @param target 目标权重
   * @returns 广告索引
   */
  private binarySearch(target: number): number {
    let left = 0
    let right = this.cumulativeWeights.length - 1

    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      if (this.cumulativeWeights[mid] < target) {
        left = mid + 1
      } else {
        right = mid
      }
    }

    return left
  }

  getAd() {
    if (this.ads.length === 0) return undefined
    const randomWeight = Math.random() * this.weightSum
    const index = this.binarySearch(randomWeight)
    return this.ads[index]
  }
  constructor(place: AdPlaceEnum) {
    this.adPlace = place
  }
}
