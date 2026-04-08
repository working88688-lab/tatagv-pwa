/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/sys/region.ts
 * @Date: 2021-12-06 16:26:38
 * @LastEditors: lichunfeng
 * @LastEditTime: 2021-12-14 14:23:07
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'

import type { RegionModel } from '/@/models/sys/regionModel'

enum Api {
  AllRegion = '/web/region/distinct/list',
  /** 城市列表 */
  regionList = `/region/regionList`,
  /** 热门城市列表 */
  hotRegionList = `/region/hotRegionList`,
}

/**
 * @description: 获取所有行政区域
 */
export function fetchAllRegion() {
  return defHttp.get<RegionModel[]>({
    url: Api.AllRegion,
  })
}

/**
 * @description: 城市列表
 */
export function regionList() {
  return defHttp.get({
    url: Api.regionList,
  })
}

/**
 * @description: 热门城市列表
 */
export function hotRegionList() {
  return defHttp.get({
    url: Api.hotRegionList,
  })
}
