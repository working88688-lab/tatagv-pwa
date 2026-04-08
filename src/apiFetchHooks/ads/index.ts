/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/apiFetchHooks/ads/index.ts
 * @Date: 2021-10-13 18:20:44
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-09-22 15:35:26
 * @Description:广告
 */

import { AdStation, AdvertisementInfo } from '/@/models/ads'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 获取广告 */
  getAdPlaceList = '/all/ad/place/list',
  /** 广告上报 */
  clickReport = `/all/ad/click/report`,
  /** 广告频道 */
  adStation = `/all/ad/station/list`,
}
/**
 * @description: 获取广告
 */
export const useFetchAdList = () =>
  defHttp.get<AdvertisementInfo[]>({
    url: Api.getAdPlaceList,
  })

/**
 * @description: 广告上报
 */
export const useFetchAdReport = (id: string) =>
  defHttp.post({
    url: Api.clickReport,
    params: {
      id,
    },
  })

/**
 * @description: 广告频道
 */
export const useFetchAdStation = (advertiseType?: number) =>
  defHttp.get<AdStation[]>({
    url: Api.adStation,
    params: {
      advertiseType,
    },
  })
