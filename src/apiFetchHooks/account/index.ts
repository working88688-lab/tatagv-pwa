/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/apiFetchHooks/account/index.ts
 * @Date: 2021-11-08 15:54:43
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-04 17:14:25
 * @Description:
 */
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import type {
  H5RegisterParams,
  UserInfo,
  UserRegisterParams,
  PhoneLoginParams,
  ReqCheckParams,
  UserAssets,
  EditUser,
} from '/@/models/sys/userModel'

import { CollectType } from '/@/models/home'

import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import type { VideoType } from '/@/models/video'
import { splicingDomainByArray } from '/@/utils'
import { SeriesParams } from '/@/models/mine/collect'
import { ProtrayBaseType } from '/@/models/portray'
const listKey = 'data'

enum Api {
  /** 游客登录 */
  userTravelerLogin = '/user/traveler',
  /** 获取用户资产 */
  userAssets = '/user/acc/getAccFunds',
  /** 更新用户信息 */
  updateUserInfo = '/user/base/info',
  /** 用户主动注册 */
  userRegister = '/user/register',
  /** 手机号登录 */
  phoneLogin = '/user/login',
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
  /** 城市列表 */
  regionList = `/region/regionList`,
  /** 热门城市列表 */
  hotRegionList = `/region/hotRegionList`,
  /** 绑定手机号 */
  bindMobile = `/user/bind/mobile`,
  /** 获取验证码 */
  reqGet = '/user/captcha',
  /** 用户关注列表 */
  attentionBloggers = '/bloggerAttention/attentionBloggers',
  /** 用户粉丝列表 */
  getUserFans = '/bloggerAttention/fans',
  /** 用户收藏视频列表 */
  userFavorites = '/video/userFavorites',
  /** 我订阅的话题列表 */
  minesubscritopicList = '/topic/subscribe/list',

  /// 关注列表
  focusList = '/studio/myAttentionAllStudio',
  /// 我的订阅列表
  subscribeList = '/userStudioSubscribe/mySubscribeList',
  // 关注约会列表
  focusGirlsList = '/meet/user/like/list',
  /// 推广里的目前推广人数
  spreadNumberRecently = '/user/getMyProxyPersonNum',
  /// 取消关注 或者关注
  cancelFocusAndFous = '/studio/attention',

  shareuserinfo = '/user/getProxySimpleInfo',

  avatarlist = '/user/getUserAvatars',

  coinExchangeList = '/exchangeProduct/list',
  coinExchangeReq = '/exchangeProduct/exchange',
  /// 折扣券
  discountsList = '/user/discountCoupon/list',
  /// 签到数据
  signdata = '/userSign/getSignData',
  /// 签到请求
  signReq = '/userSign/sign',
  ///收益购买详情
  incomevideos = '/video/getPurVideoRecordByVideoId',

  /** 收藏的合集列表 */
  likecollectionList = '/bloggerCollection/collect',
  /** 作品合集列表 */
  worksCollections = '/bloggerCollection/queryCollectionByUser',
  // 添加合集系列
  addseries = '/bloggerCollection/add',

  // 购买过的基图
  boughPhotos = '/portray/buyPictureList',

  // 收藏过的基图列表
  likePhotos = '/portray/favoritePictureList',

}
// /tran/user/acc
const manual = true
const page = 1
const pageSize10 = 10
const pageSize = 30


/**
 * @description: 用户创建系列
 */
export const userCreateSeries = () =>
  useRequest(
    (params: SeriesParams) =>
      defHttp.post({
        url: Api.addseries,
        params,
      }),
    { manual }
  )

/**
 * @description: 我的订阅列表
 * 类型 1-工作室 2-女优 3-男优
 */
export function subscribeList(params: { page: number; pageSize: number; studioType: number }) {
  return defHttp.get({
    url: Api.subscribeList,
    params,
  })
}
/**
 * @description: 视频收藏列表
 */
export const userFavorites = (videoMark: number) => {
  const fetchParams = {
    videoMark,
    pageSize: 10,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.userFavorites,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : true
      },
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 收藏或者购买过的基图列表
 */
export const boughtorLikeGayPhotosReq = (isbuy?: boolean) => {
  const fetchParams = {
    pageSize: 30,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: ProtrayBaseType[]
    }
    dataList: ProtrayBaseType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: ProtrayBaseType[]
    }>({
      url: isbuy ? Api.boughPhotos : Api.likePhotos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : true
      },
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}


/**
 * @description: 订阅的话题圈
 */
export function subscribedCircles(params: { page: number; pageSize: number }) {
  return defHttp.get({
    url: Api.minesubscritopicList,
    params,
  })
}

/**
 * @description:默认登录, 用户首次进入网页,进行默认登录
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
 * @param {*}
 * @return {*}
 */
export const useFetchUpdateUserInfo = () =>
  useRequest(
    (params?: { userId: number }) =>
      defHttp.post<UserInfo>({
        url: Api.updateUserInfo,
        params,
      }),
    {
      manual: true,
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
    { manual }
  )

/**
 * @description: 用户主动注册
 * @param {*}
 * @return {*}
 */
export const useUserInitialiveRegister = () =>
  useRequest(
    (params: UserRegisterParams, errorMessageMode: ErrorMessageMode = 'modal') =>
      defHttp.post<UserInfo>(
        {
          url: Api.userRegister,
          params,
        },
        {
          errorMessageMode,
        }
      ),
    { manual }
  )

/**
 * @description: 手机号登录
 */
export const useUserPhoneLogin = () =>
  useRequest(
    (params: PhoneLoginParams, errorMessageMode: ErrorMessageMode = 'modal') =>
      defHttp.post<UserInfo>(
        {
          url: Api.phoneLogin,
          params,
        },
        {
          errorMessageMode,
        }
      ),
    { manual }
  )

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
 * @description: 手机号登录
 */
export function phoneLogin(
  params: { captcha: string; mobile: string },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.phoneLogin,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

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
 * @description: 编辑用户信息
 */
export const useUserInfoEdit = () =>
  useRequest(
    (params: EditUser, errorMessageMode: ErrorMessageMode = 'modal') =>
      defHttp.post(
        {
          url: Api.userEdit,
          params,
        },
        {
          errorMessageMode,
        }
      ),
    { manual }
  )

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

/**
 * @description: 获取分享链接
 */
export function fetchShareUrl() {
  return defHttp.get({
    url: Api.getShareUrl,
  })
}

/**
 * @description: 获取分享页面的配置信息
 */
export function getshareResultConfig() {
  return defHttp.get({
    url: '/user/getDataProcess',
  })
}
/**
 * @description: 获取分享链接
 */
export const useFetchGroupList = (type: number) =>
  useRequest(() =>
    defHttp.get<
      {
        createdAt: string
        /** 类型 1：Telegram群 2：Potato群 3：QQ群 4：专属微信群 5: Enigma群 */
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
      params: { type: type },
    })
  )

/**
 * @description: 获取用户分享链接
 */
export const useGetSharedLink = () =>
  useRequest(
    () =>
      defHttp.get<{
        signUrl: string
      }>({
        url: Api.shared,
      }),
    {
      manual,
    }
  )

/**
 * @description: 已购视频列表
 */
export const userHasBoughtVideoList = (videoMark: number, userId: number) => {
  const fetchParams = {
    videoMark,
    userId,
    pageSize: 10,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.buyedVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : true
      },
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 关注列表
 * 0-全部，1-工作室，2-女优，3-男优
 */
export function FocusItemsReq(params: { type: number; page: number; pageSize: number }) {
  return defHttp.get({
    url: Api.focusList,
    params,
  })
}

/// 关注约会列表  目前只传1
export function FocusGirlsReq(params: { meetType: number; page: number; pageSize: number }) {
  return defHttp.get({
    url: Api.focusGirlsList,
    params,
  })
}

/**
 * @description: 推广里的目前推广人数
 */
export function getSpreadNumberRecently() {
  return defHttp.get({
    url: Api.spreadNumberRecently,
  })
}

/**
 * @description: 关注或者取消关注工作室和男友女友
 */
export function cancelFocusAndFousItemReq(params: { attention: boolean; studioId: number }) {
  return defHttp.post({
    url: Api.cancelFocusAndFous,
    params,
  })
}

export function shareuserinforeq() {
  return defHttp.get({
    url: Api.shareuserinfo,
  })
}

/**头像框库
 */
export function avatarFrameList() {
  return defHttp.get({
    url: Api.avatarlist,
  })
}

/**
 * @description: 钻石兑换列表
 */
export function coinExchangeListReq() {
  return defHttp.get({
    url: Api.coinExchangeList,
  })
}

/**
 * @description: 钻石兑换
 * (params: { exchangeProductId: number })
 */
export const coinExchangeReq = () =>
  useRequest(
    (params: { exchangeProductId: number }) =>
      defHttp.post<{}>({
        url: Api.coinExchangeReq,
        params,
      }),
    { manual }
  )

/**
 * @description: 折扣券列表
 */
export function discountListReq() {
  return defHttp.get({
    url: Api.discountsList,
  })
}

/**
 * @description: 签到数据
 */
export function signDataReq() {
  return defHttp.get({
    url: Api.signdata,
  })
}

/**
 * @description: 签到
 */
export function signReq() {
  return defHttp.post({
    url: Api.signReq,
  })
}

/**
 * @description: 个人关注列表
 * 
 */

export const useFetchUserAtten = (isAttention: boolean) => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: UserInfo[]
    }
    dataList: UserInfo[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: UserInfo[]
    }>({
      url: isAttention ? Api.attentionBloggers : Api.getUserFans,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    listKey,
    manual,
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
 * @description: 个人收藏合集列表
 * 
 */

export const likecollectionListReq = () => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: CollectType[]
    }
    dataList: CollectType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: CollectType[]
    }>({
      url: Api.likecollectionList,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    listKey,
    manual,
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
 * @description: 查询用户合集列表
 * 
 */

export const queryUserCollectionsReq = (userId: number) => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
    userId: userId
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: CollectType[]
    }
    dataList: CollectType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: CollectType[]
    }>({
      url: Api.worksCollections,
      params: fetchParams,
    })
  }

  return useLoadMore(fetch, {
    listKey,
    manual,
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
 * @description: 视频收益详情列表
 */
export function incomevideodetails(params: {
  id: number
  page: number
  pageSize: number
  searchTime?: string
}) {
  return defHttp.get({
    url: Api.incomevideos,
    params,
  })
}
