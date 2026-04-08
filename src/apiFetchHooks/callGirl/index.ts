/*
 * @Author: lichunfeng
 * @Date: 2021-12-09 20:32:52
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 20:21:03
 * @Description:
 */
import { useLoadMore, useRequest } from 'vue-request'
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'
import { MeetuserType, MeetuserInfo } from '/@/models/meet'

enum Api {
  /** 约吧列表 */
  meetUserList = '/meet/user/list',
  /** 楼凤详情 */
  getLfInfo = '/meet/user/dtl',
  /** 关注楼凤用户 */
  addLfFan = '/meet/user/like',
  /** 取消关注楼凤用户 */
  cancelLfFan = '/meet/user/like/cancel',
  /** 解锁 */
  meetLock = '/meet/user/reservation',
}

/**
 * @description: 获取外围列表
 */
export function getMeetUserList(
  params: {
    provinceName: string
    cityName: string
    pageSize: number
    page: number
    officialRecommend: boolean
  },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.get(
    {
      url: Api.meetUserList,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description:  获取用户详情
 */
export const getLfInfo = (meetUserId: number | string) =>
  useRequest(
    () =>
      defHttp.get<MeetuserInfo>({
        url: Api.getLfInfo,
        params: {
          meetUserId,
        },
      }),
    {
      manual: false,
      formatResult(resData) {
        return resData
      },
    }
  )

/**
 * @description: 楼凤解锁
 */
export function meetLock(
  params: { meetUserId: number; contactDetails: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.meetLock,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 关注楼凤用户
 */
export function addLfFan(params: { meetUserId: number }) {
  return defHttp.post({
    url: Api.addLfFan,
    params,
  })
}

/**
 * @description: 取消关注用户
 */
export function cancelLfFan(params: { meetUserId: number }) {
  return defHttp.post({
    url: Api.cancelLfFan,
    params,
  })
}
