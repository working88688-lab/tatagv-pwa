/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/apiFetchHooks/portray/index.ts
 * @Date: 2023-03-03 10:49:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-06 11:36:46
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { PortrayClassifyType, ProtrayBaseType, ProtrayDetailType } from '/@/models/portray'

enum API {
  /** 获取写真分类 */
  portrayClassifyList = `/portray/getClass`,
  /** 根据分类获取图集列表 */
  portrayClassifyPictureList = `/portray/getPictureListByClass`,
  /** 获取图集详情 */
  portrayPictureDetail = `/portray/getPictureDetailById`,
  /** 收藏写真 */
  portrayFavorite = `/portray/favoritePicture`,
  /** 购买写真 */
  portrayBuyPicture = `/portray/buyPicture`,
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 获取写真分类
 * @return {*}
 */
export function useFetchPortrayClassifyList() {
  return useRequest(
    () =>
      defHttp.get<{
        data: PortrayClassifyType[]
        total: number
      }>({
        url: API.portrayClassifyList,
      }),
    {
      formatResult({ data }) {
        return data
      },
    }
  )
}

/**
 * @description: 根据分类ID 获取写真列表
 * @param {*} classId
 * @return {*}
 */
export function useFetchPortrayClassifyPictureList(classId = 0) {
  const fetchParams = reactive({
    classId,
    page,
    pageSize,
  })

  function fetch(r?: {
    data: {
      domain: string
      data: ProtrayBaseType[]
    }
    dataList: ProtrayBaseType[]
  }) {
    if (r?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: ProtrayBaseType[]
    }>({
      url: API.portrayClassifyPictureList,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    listKey,
    isNoMore(r) {
      return r ? r.data.length < pageSize : false
    },
    formatResult({ domain, data }) {
      return {
        domain,
        data: splicingDomainByArray(domain, data),
      }
    },
  })
}
/**
 * @description: 获取写真详情
 * @param {string} portrayPicId
 * @return {*}
 */
export function useFetchPortrayDetail(portrayPicId: string | number) {
  return useRequest(() =>
    defHttp.get<{
      data: ProtrayDetailType
      domain: string
    }>({
      url: API.portrayPictureDetail,
      params: { portrayPicId },
    })
  )
}
/**
 * @description: 收藏/取消收藏(写真,图集)
 * @param {object} params
 * @return {*}
 */
export function useFetchPortrayFavorite(params: { favorite: boolean; portrayPicId: number }) {
  return useRequest(() =>
    defHttp.post({
      url: API.portrayFavorite,
      params,
    })
  )
}

/**
 * @description: 购买写真
 * @param {number} portrayPicId
 * @return {*}
 */
export function useFetchPortrayBuyPicture(portrayPicId: number) {
  return useRequest(() =>
    defHttp.post({
      url: API.portrayBuyPicture,
      params: { portrayPicId },
    })
  )
}
