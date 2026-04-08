/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/apiFetchHooks/sys/tran.ts
 * @Date: 2021-11-08 16:09:30
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-06 20:07:24
 * @Description:
 */
import { useRequest, useLoadMore } from 'vue-request'
import { reactive } from 'vue'
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import { defHttp } from '/@/utils/http/axios'
import type {
  ShoppingType,
  PayActionParams,
  RechargeRecordType,
  ExchangeCode,
  WalletTradeItem,
  WalletProfitItem,
  WalletProfitResp,
  LevelCardsResp,
} from '/@/models/sys/tran'
import { string } from 'vue-types'

enum Api {
  /** 购买视频 */
  buyVideo = '/tran/pur/video',
  /** 获取Vip,钻石 等商品列表 */
  vipCardList = '/user/vip/card/list',
  /** 提交支付请求,获取支付链接 */
  getPayUrl = '/rech/sumbit',
  /** 获取用户充值记录(购买会员or钻石) */
  getRechList = '/rech/list',
  /** 获取兑换码信息 */
  getRedeemInfo = '/user/redeem/info',
  /** 兑换Vip */
  redeemVip = '/user/redeem/vip',
  /** 获取钱包明细 */
  flowRecord = '/tran/view/list',
  /** 获取钱包收益记录 */
  profitList = '/user/proxy/data/dtl',
  /**动态视频售卖收益明细 */
  videoWalletProfitList = '/community/dynamic/dynamicVideoSellList',
  /**动态打赏收益明细 */
  dynamicWalletProfitList = '/community/dynamic/dynamicRewardList',
  /** 用户收益 */
  userIncome = '/user/income',
  /** 用户收益统计 */
  incomeStat = '/user/incomeStat',
  proxyData = '/user/proxy/data',
  ///会员权益列
  levelCardList = '/sharegrade/getShareGradeList',
  /**提现 */
  withdrawreq = '/wd/apply',
  /** 提现配置 */
  withdrawconfig = '/wd/config',

  /** vip通知 */
  vipnotices = '/sys/getVipAnn',

}

const listKey = 'data'
const manual = true
const page = 1
const pageSize10 = 10
const pageSize = 30

/**
 * @description: 获取用户收益统计
 */
export function incomeStat() {
  return defHttp.get({
    url: Api.incomeStat,
  })
}

/**
 * @description: 代理用户业绩
 */
export function proxyData() {
  return defHttp.post({
    url: Api.proxyData,
  })
}

/**
 * @description: 获取用户收益
 */
export function userIncome(params: {
  incomeType: number
  page: number
  pageSize: number
  date: string
}) {
  return defHttp.get({
    url: Api.userIncome,
    params,
  })
}

/**
 * @description: 购买视频
 */
export const useFetchBuyVideo = () =>
  useRequest(
    (
      params: {
        videoId: number
      },
      errorMessageMode: ErrorMessageMode = 'modal'
    ) =>
      defHttp.post(
        {
          url: Api.buyVideo,
          params,
        },
        {
          errorMessageMode,
        }
      ),
    {
      manual,
    }
  )

/**
 * @description: 获取会员卡,钻石列表
 */
export const useFetchVipCardList = () =>
  useRequest(() =>
    defHttp.get<ShoppingType>({
      url: Api.vipCardList,
    })
  )

/**
 * @description: 获取等级会员权益列表
 */
export const useFetchLevelCardList = () =>
  useRequest(() =>
    defHttp.get<LevelCardsResp>({
      url: Api.levelCardList,
    })
  )



export interface VipNoticeItem {
  name: string
  content: string
}

/**
* @description: 获取vip公告通知跑马灯列表
*/
export const getVipNoticeItemsReq = () =>
  useRequest(() =>
    defHttp.get<{ data: VipNoticeItem[] }>({
      url: Api.vipnotices,
    })
  )

/**
 * @description: 获取支付链接
 */
export const useFetchGetPayUrl = () =>
  useRequest(
    (params: PayActionParams) =>
      defHttp.post<{
        url: string
      }>({
        url: Api.getPayUrl,
        params,
      }),
    { manual }
  )

/**
 * @description: 获取钱包明细
 */
export const useFetchFlowRecord = () => {
  const fetchParams = {
    page: 1,
    pageSize: 50,
  }
  const fetch = (returnData?: {
    data: {
      data: WalletTradeItem[]
      total: number
    }
    dataList: WalletTradeItem[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page += 0
    }

    return defHttp.get<{
      data: WalletTradeItem[]
      total: number
    }>({
      url: Api.flowRecord,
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

interface FetchGetRechListType {
  data: RechargeRecordType[]
  total: number
}

/** 获取支付记录 */
export const useFetchGetRechList = () => {
  const fetchParams = {
    page: 1,
    pageSize: 50,
  }

  const fetch = (returnData?: { data: FetchGetRechListType; dataList: RechargeRecordType[] }) => {
    if (returnData?.data?.data?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page += 0
    }

    return defHttp.get<{
      data: RechargeRecordType[]
      total: number
    }>({
      url: Api.getRechList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore<FetchGetRechListType, Parameters<typeof fetch>, RechargeRecordType[]>(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
    }),
  }
}

/** 获取支付记录 */
export const coinexchangeRecordList = () => {
  const fetchParams = {
    page: 1,
    pageSize: 50,
    tranType: 34,
  }

  const fetch = (returnData?: { data: FetchGetRechListType; dataList: RechargeRecordType[] }) => {
    if (returnData?.data?.data?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page += 0
    }

    return defHttp.get<{
      data: RechargeRecordType[]
      total: number
    }>({
      url: Api.flowRecord,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore<FetchGetRechListType, Parameters<typeof fetch>, RechargeRecordType[]>(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
    }),
  }
}

/**
 * @description: 获取兑换码详情信息
 */
export const useFetchRedeemInfo = () =>
  useRequest(
    (params: { reCode: string }) =>
      defHttp.get<ExchangeCode>({
        url: Api.getRedeemInfo,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 兑换vip
 */
export const useFetchRedeemVip = () =>
  useRequest(
    (params: { reCode: string }) =>
      defHttp.post<{
        /** VIP到期时间 */
        expiredVip: string
        /** 兑换vip天数 */
        vipDay: number
      }>({
        url: Api.redeemVip,
        params,
      }),
    {
      manual,
    }
  )

/// 提现请求参数
export interface WithDrawReqParamters {
  accountNo: string
  money: number
  ///提现方式 (0-余额; 1-支付宝; 2-微信; 3-云闪付
  payType: number
  ///提现货币类型 (1-余额; 2-钻石)
  purType: number
  /// 提现真实姓名
  receiptName: string
}
/**
 * @description: 提现请求
 */
export const WalletWithdrawReq = () =>
  useRequest(
    (params: WithDrawReqParamters) =>
      defHttp.post<{}>({
        url: Api.withdrawreq,
        params,
      }),
    { manual }
  )

/**钱包收益明细列表item */
export interface WalletProfitListItem {
  ////购买者昵称
  buyerNickName: string
  ////创建时间
  createdAt: string
  ////钻石
  gold: number

  buyerId: number
}
/**
 * @description: 获取钱包收益列表
 * @type 视频  打赏
 */
export const walletProfitDetailListReq = (id: number, type: number) => {
  const fetchParams = {
    page: 1,
    pageSize: 50,
    ///业务对应Id，如视频Id,漫画id,签到任务Id，积分奖品Id等
    id: id,
  }
  const fetch = (returnData?: {
    data: {
      data: WalletProfitListItem[]
    }
    dataList: WalletProfitListItem[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      data: WalletProfitListItem[]
    }>({
      url: type === 1 ? Api.videoWalletProfitList : Api.dynamicWalletProfitList,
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

/**
 * @description: 获取钱包明细
 */
export function flowRecord(params: {
  currencyType: number
  page: number
  pageSize: number
  startTime: string
  endTime: string
  tranType: number
}) {
  return defHttp.get({
    url: Api.flowRecord,
    params,
  })
}
/// 收益记录
export function profitListReq(params: {
  page: number
  pageSize: number
  incomeType: number
  date: string
}) {
  return defHttp.post({
    url: Api.profitList,
    params,
  })
}

export interface WithdrawParams {
  accountNo: string
  money: number
  payType: number
  purType: number
  receiptName: string
}

export interface ConfigItem {
  maxQuota: number
  minQuota: number
  payType: number
  balaRate: number
  goldRate: number
}

/**
 * @description: 体现配置
 */
export const withdrawConfig = () =>
  useRequest(
    () =>
      defHttp.get<{ data: ConfigItem[] }>({
        url: Api.withdrawconfig,
      }),
    {
      manual,
    }
  )
