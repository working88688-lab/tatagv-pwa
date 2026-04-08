/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong/src/apiFetchHooks/sys/account.ts
 * @Date: 2021-11-25 15:00:58
 * @LastEditors: wdz
 * @LastEditTime: 2025-12-02 20:15:07
 * @Description:
 */
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { ShareUserItem } from '/@/models/mine/share'
import type {
  EditUser,
  H5RegisterParams,
  PhoneLoginParams,
  ReqCheckParams,
  UserAssets,
  UserInfo,
} from '/@/models/sys/userModel'
import type { VideoType } from '/@/models/video'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'
import type { ErrorMessageMode } from '/@/utils/http/axios/types'

enum Api {
  /** 推广用户列表 */
  shareList = '/user/getUserProcess',
  /** 游客登录 */
  userTravelerLogin = '/user/traveler',
  /** 获取用户资产 */
  userAssets = '/user/acc/getAccFunds',
  /** 更新用户信息 */
  updateUserInfo = '/user/base/info',
  /** 手机号登录 */
  phoneLogin = '/user/login',
  /** 获取验证码 */
  reqGet = '/user/captcha',
  /** 验证码验证 */
  reqCheck = '/captcha/check',
  /** 获取分享链接 */
  getShareUrl = '/user/shared/link',
  /** 获取各种群 */
  getGroupList = '/sys/group/list',

  /** 获取用户分享链接 */
  shared = '/user/shared/link',
  /** 获取已经购买的视频 */
  buyedVideos = `/video/userPurVideo`,
  /** 编辑用户信息 */
  userEdit = `/user/modify/info`,
  /** 绑定手机号 */
  bindMobile = `/user/bind/mobile`,
  /** 获取系统头像 */
  sysavatars = '/user/getSystemHead',
  /**账号登录 */
  accLogin = '/user/account/login',
  /**账号注册 */
  accRegister = '/user/register',
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 账号登录
 */
export function accountLogin(
  params: { account: string; password: string; deviceId: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.accLogin,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 账号注册
 */
export function accountRegister(
  params: { account: string; password: string; deviceId: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.accRegister,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description:默认登录, 游客身份, 用户首次进入网页,进行默认登录
 * @param {*}
 * @return {*}
 */
export const useFetchUserTravelerLogin = () =>
  useRequest(
    (params: H5RegisterParams) =>
      defHttp.post<UserInfo>({
        url: Api.userTravelerLogin,
        params,
      }),
    { manual }
  )

/**
 * @description: 更新用户基本信息
 */
export const useFetchUpdateUserInfo = () =>
  useRequest(
    (params?: { userId: number }) =>
      defHttp.post<UserInfo>({
        url: Api.updateUserInfo,
        params,
      }),
    { manual }
  )

/**
 * @description: 获取用户基本信息
 */
export const useFetchGetUserInfo = () =>
  useRequest(
    (params?: { userId: number }) =>
      defHttp.post<UserInfo>({
        url: Api.updateUserInfo,
        params,
      }),
    {
      manual,
      formatResult(data) {
        return splicingDomainByObject(data.imgDomain, data)
      },
    }
  )

/**
 * @description: 获取用户资产
 */
export const useFetchUserAssets = () =>
  useRequest(
    () =>
      defHttp.get<UserAssets>({
        url: Api.userAssets,
      }),
    {
      manual,
    }
  )

/**
 * @description: phone login
 */
export function phoneLogin(params: PhoneLoginParams, errorMessageMode: ErrorMessageMode = 'modal') {
  return defHttp.post<UserInfo>(
    {
      url: Api.phoneLogin,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

// /**
//  * @description: 获取验证码
//  */
// export function reqGet(params: ReqGetParams, errorMessageMode: ErrorMessageMode = 'modal') {
//   return defHttp.get(
//     {
//       url: Api.reqGet,
//       params,
//     },
//     {
//       errorMessageMode,
//     }
//   )
// }

/**
 * @description: 获取验证码
 */
export function reqGet(
  params: { captcha: string; mobile: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.reqGet,
      params,
    },
    {
      errorMessageMode,
    }
  )
}
/**
 * @description: 验证验证码
 */
export function reqCheck(params: ReqCheckParams, errorMessageMode: ErrorMessageMode = 'modal') {
  return defHttp.post(
    {
      url: Api.reqCheck,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 编辑用户信息
 */
export function userEdit(params: EditUser, errorMessageMode: ErrorMessageMode = 'modal') {
  return defHttp.post(
    {
      url: Api.userEdit,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 获取分享链接
 */
export function fetchShareUrl(videoId: number) {
  return defHttp.get<{
    linkText: string
    url: string
  }>({
    url: Api.getShareUrl,
    params: { videoId },
  })
}

/**
 * @description: 获取群
 */
export function fetchGroupList() {
  return defHttp.get<
    {
      createdAt: string
      /** 类型 1：Telegram群 2：Potato群 3：QQ群 4：专属微信群 5:egm*/
      groupType: 1 | 2 | 3 | 4 | 5
      id: string
      /** 链接 */
      link: string
      /** 名字 */
      name: string
      /** 排序字段 */
      sort: number
      updatedAt: string
    }[]
  >({
    url: Api.getGroupList,
  })
}

/**
 * @description: 获取用户分享链接
 */
export function getSharedLink() {
  return defHttp.get<{
    signUrl: string
  }>({
    url: Api.shared,
  })
}

export function fetchUserBuyedVideos(params: {
  /** 是否刷片视频 */
  brush?: boolean
  page: number
  pageSize: number
  /** 用户ID */
  userId: number
}) {
  return
}

/**
 * @description: 获取用户购买视频列表
 */
export const useFetchUserBuyedVideos = (
  /** 用户ID */
  userId: number
) => {
  const fetchParams = reactive({
    pageSize: 10,
    page: 1,
    userId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      list: VideoType[]
      total: number
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      list: VideoType[]
      total: number
    }>({
      url: Api.buyedVideos,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      isNoMore: (r) => {
        return r ? r.list.length < fetchParams.pageSize : false
      },
      formatResult: ({ domain, list, total }) => ({
        domain,
        total,
        list: splicingDomainByArray(domain, list),
      }),
    }),
  }
}

/**
 * @description: 手机号绑定
 */
export function bindMobile(
  params: { captcha: string; mobile: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.bindMobile,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 推广用户列表
 */
export const shareUserList = (day?: string) => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 10,
    day,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      data: ShareUserItem[]
      total: number
    }
    dataList: ShareUserItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: ShareUserItem[]
      total: number
    }>({
      url: Api.shareList,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (v) => (v ? v.data.length < fetchParams.pageSize : false),
    }),
  }
}

export interface SysAvatarItem {
  img: string
}
/**
 * @description: 获取系统头像
 */

export const systemAvatasReq = () => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 50,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      data: SysAvatarItem[]
    }
    dataList: SysAvatarItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: SysAvatarItem[]
    }>({
      url: Api.sysavatars,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (v) => (v ? v.data.length < fetchParams.pageSize : false),
    }),
  }
}
