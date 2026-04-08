/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/apiFetchHooks/sys/sys.ts
 * @Date: 2021-11-09 11:47:17
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-07 11:34:41
 * @Description:
 */
import { useLoadMore, useRequest } from 'vue-request'
import { SysAnnouncementType, SysHomePageActivityType } from '/@/models/sys/announcement'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 系统公告 */
  annList = '/sys/ann',
  /** 首页活动入口 */
  indexActives = '/activity/into',
  /** 获取推荐app入口 */
  getH5Url = '/url/recommend/getH5Url',
  /** 获取用户消息 */
  getUserNotice = '/information/user/notice',
  /** 获取系统通知消息 */
  getSysNotice = '/information/sys/notice',
  /** 获取通知数量 */
  getMsgNoticeNum = '/information/msgNoticeNum',
  /** 联系官方 */
  rentalList = '/ad/rental/list',
  /** 公告列表 */
  allann = '/news/add/list',
}

const manual = true

/**
 * @description: 获取公告
 */
export function fetchAppAnnouncement() {
  return defHttp.get<SysAnnouncementType>({
    url: Api.annList,
  })
}

/**
 * @description: 获取公告
 */
export const useFetchAppAnnouncement = () =>
  useRequest(fetchAppAnnouncement, {
    manual,
  })

/**
 * @description: 获取公告列表
 */
export function fetchAppAnnouncementList(params: { page: number; pageSize: number }) {
  return defHttp.get<{
    data: SysAnnouncementType[]
  }>({
    url: Api.allann,
    params,
  })
}

/**
 * @description: 获取公告列表
 */
export const useFetchAppAnnouncementList = (params: { page: number; pageSize: number }) =>
  useRequest(fetchAppAnnouncementList(params), {
    manual,
  })

/**
 * @description: 获取活动列表
 */
export function fetchAppActivity() {
  return defHttp.post<SysHomePageActivityType[]>({
    url: Api.indexActives,
  })
}

/**
 * @description: 获取活动列表
 */
export const useFetchAppActivity = () =>
  useRequest(fetchAppActivity, {
    manual,
  })

/**
 * @description: 推荐app入口
 */
export function getH5Url() {
  return defHttp.get({
    url: Api.getH5Url,
  })
}

/**
 * @description: 获取y应用中心地址
 */
export function getAppcenterurl() {
  return defHttp.get<{ url: string }>({
    url: Api.getH5Url,
  })
}

/**
 * @description: 获取用户消息
 * informationType  评论4  粉丝5  点赞6
 */
export function getUserNotice(params: {
  page: number
  pageSize: number
  informationType?: number
}) {
  return defHttp.get({
    url: Api.getUserNotice,
    params,
  })
}

/**
 * @description: 通知消息数
 */
export interface MessageCountItem {
  followedNoticedNum: number
  followedNoticedData: string
  praisedNoticeNum: number
  commentNoticeNum: number
  commentNoticeData: string
  rewardNoticeNum: number
  sysNoticeNum: number
  sysNoticeData: string

}

export function getMsgNoticeNum() {
  return defHttp.get<MessageCountItem>({
    url: Api.getMsgNoticeNum,
  })
}

/**
 * @description: 联系官方
 */
export function rentalList() {
  return defHttp.get<{
    data: ContactRes[]
  }>({
    url: Api.rentalList,
  })
}

export interface ContactRes {
  contactNo: string
  createdAt: string
  id: string
  sortNum: number
  title: string
  updatedAt: string
}

/**系统公告 */
export interface SystemMessageItem {
  /// 消息内容
  content: string
  /// 创建日期
  createdAt: string
}

/**
 * @description: 获取系统通知消息
 */

export const getSysNotice = () => {
  const fetchParams = {
    page: 1,
    pageSize: 50,
  }
  const fetch = (returnData?: {
    data: {
      data: SystemMessageItem[]
    }
    dataList: SystemMessageItem[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page += 0
    }

    return defHttp.get<{
      data: SystemMessageItem[]
    }>({
      url: Api.getSysNotice,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
    }),
  }
}
