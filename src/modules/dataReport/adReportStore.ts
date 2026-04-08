import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import store from '/@/store'
import { ReportAdvertisementInfo } from './models'
import { useDataReporting } from './index'

const NAME = 'adReport'

hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class AdReport extends VuexModule {
  //展示广告列表
  private reportAdList: ReportAdvertisementInfo[] = []

  get getReportAdList() {
    return this.reportAdList
  }

  @Mutation
  commitReportAdList(ad: ReportAdvertisementInfo) {
    this.reportAdList = [...this.reportAdList, ad]
  }

  @Mutation
  commitRemoveReportAdList(clear: boolean) {
    this.reportAdList = clear ? [] : this.reportAdList.slice(30)
  }
  @Action
  async fetchAdReportAction(clear: boolean) {
    if (this.reportAdList.length === 0) return
    const groupedByadPlace: any = this.reportAdList.reduce(
      (accumulator: any, currentObject: ReportAdvertisementInfo) => {
        const key = currentObject.adPlace // 获取要分组的属性值
        if (!accumulator[key]) {
          accumulator[key] = [] // 如果该键不存在，则创建空数组
        }
        accumulator[key].push(currentObject)
        return accumulator
      },
      {}
    )
    this.commitRemoveReportAdList(clear)
    for (let item in groupedByadPlace) {
      const adList = groupedByadPlace[item]
      if (adList && adList.length) {
        const adId = adList.map((v: ReportAdvertisementInfo) => v.id).join(',')
        const params = {
          event: 'ad_impression',
          page_key: adList[0].page_key,
          page_name: adList[0].page_name,
          ad_slot_key: item,
          ad_slot_name: item,
          ad_id: adId,
          creative_id: '',
          ad_type: item,
        }
        try {
          await useDataReporting(params)
        } catch (e) {
          console.log('失败')
        }
      }
    }
  }
}

export const adReportStore = getModule<AdReport>(AdReport)
