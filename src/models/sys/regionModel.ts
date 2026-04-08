/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/models/sys/regionModel.ts
 * @Date: 2021-09-09 11:45:19
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-09 11:47:18
 * @Description:
 */
export interface RegionModel {
  areaCode: string
  cityName: string
  code: string
  distinctId: number
  distincts: CityModel[]
  extra: string
  initial: string
  initials: string
  name: string
  order: string
  parentId: number
  pinyin: string
  suffix: string
}

export type ProvinceModel = Omit<RegionModel, 'distincts'>

export interface CityModel {
  areaCode: string
  cityName: string
  code: string
  distinctId: number
  extra: string
  initial: string
  initials: string
  name: string
  order: string
  parentId: number
  pinyin: string
  suffix: string
}
