/*
 * @Author: wangdazhuang
 * @FilePath: /anwangjinqu/src/apiFetchHooks/ai/index.ts
 * @Date: 2023-10-11 20:29:00
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2024-03-21 17:01:35
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { reactive } from 'vue'
import { AIEntranceConfig, AiStencil, AiStencilClassify } from '/@/models/ai'
import { appStore } from '/@/store/modules/app'

enum Api {
  /** 获取AI入口配置*/
  aiEntranceConfig = `/aibox/entranceConfig`,
  /** 获取AI订单记录*/
  aiorders = `/aibox/getAiRecord`,
  /**去衣订单 */
  airemovecllothes = '/aibox/getAiRcRecordV2',
  /** 下单*/
  createAiBoxOrder = `/aibox/createAiBoxOrder`,
  /** 上传自定义模版*/
  customizeStencil = `/aibox/new/customizeStencil`,
  /** 生成自定义换脸订单*/
  newCreateAiBoxOrder = `/aibox/new/createAiBoxOrder`,
  /** 获取所有模版*/
  getAllStencil = `/aibox/getAllStencil`,
  /**删除订单记录 */
  deleteOrders = '/aibox/delAiRecord',
  /** 申诉*/
  complaint = '/aibox/appeal',
  /**单个删除 */
  deletesingle = '/aibox/delOneAiRecord',
  /**获取分类模版 */
  getClassifyStencil = '/aibox/getClassify',
}
const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 删除ai订单记录
处理状态:received-处理中,success-成功，error-失败
处理类型(1:去衣；2:图片换脸；3:视频换脸,4-自定义换脸)
 */
export function deleteAiorders(params: {
  type: 1 | 2 | 3 | 4
  status: 'received' | 'success' | 'error'
}) {
  return defHttp.post({
    url: Api.deleteOrders,
    params,
  })
}

/**删除 */

export function deleteOrder(params: { tradeNo: string }) {
  return defHttp.post({
    url: Api.deletesingle,
    params,
  })
}

/**申诉
 */

export function complaintOrder(params: { tradeNo: string }) {
  return defHttp.post({
    url: Api.complaint,
    params,
  })
}

export interface AIOrderType {
  amount: number
  fileNames: string[]
  status: 'received' | 'success' | 'error'
  type: 1 | 2 | 3 | 4
  /**模版id */
  stencilId: number
  id: string
  stencilName: string
  originalImg: string
  tradeNo: string
  /**  是否申诉：0-未申诉,1-申诉,2-重绘中,3-重绘完成,4-重绘失败,5-驳回 6-转人工处理 7-人工完成*/
  appeal: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7
  appealNum: number
}

/**去衣订单 */
export interface AIRCCCCOrderType {
  fileName: string
  status: 'received' | 'success' | 'error'
  tradeNo: string
  /**  是否申诉：0-未申诉,1-申诉,2-重绘中,3-重绘完成,4-重绘失败,5-驳回 6-转人工处理 7-人工完成*/
  appeal: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7
  appealNum: number
}

/**
 * @description: 获取AI订单记录
1:去衣；2:图片换脸；3:视频换脸,4-自定义换脸
 */
export const aiordersRequest = (params: {
  status: 'received' | 'success' | 'error'
  type: 1 | 2 | 3 | 4
}) => {
  const fetchParams = {
    page: 1,
    pageSize: 20,
    status: params.status,
    type: params.type,
  }
  const fetch = (returnData?: {
    data: {
      data: AIOrderType[]
      domain: string
    }
    dataList: AIOrderType[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      data: AIOrderType[]
      domain: string
    }>({
      url: Api.aiorders,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(appStore.getBaseImageDomain, data),
        }
      },
    }),
  }
}

/**
 * @description: 获取AI去衣订单记录
 */
export const aiRCorderList = (params: { status: 'received' | 'success' | 'error' }) => {
  const fetchParams = {
    page: 1,
    pageSize: 20,
    status: params.status,
    type: 1,
  }
  const fetch = (returnData?: {
    data: {
      data: AIRCCCCOrderType[]
      domain: string
    }
    dataList: AIRCCCCOrderType[]
  }) => {
    if (returnData?.dataList.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      data: AIRCCCCOrderType[]
      domain: string
    }>({
      url: Api.airemovecllothes,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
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
 * @description:  获取所有模版
 */

export const getAllStencil = (params: { classId: number; type: number }) => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
    type: params.type,
    classId: params.classId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: AiStencil[]
    }
    dataList: AiStencil[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: AiStencil[]
    }>({
      url: Api.getAllStencil,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        if (params.type == 2) {
          return true
        }
        return r ? r.data?.length < pageSize : false
      },
      formatResult(data) {
        return data
      },
    }),
  }
}

/**
 * @description:  获取分类模版
 */

export const getClassifyStencil = (type: number) => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
    type,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: AiStencilClassify[]
    }
    dataList: AiStencilClassify[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: AiStencilClassify[]
    }>({
      url: Api.getClassifyStencil,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual: false,
      isNoMore(r) {
        if (type == 2) {
          return true
        }
        return r ? r.data?.length < pageSize : false
      },
      formatResult({ data }) {
        return data
      },
    }),
  }
}

/**
 * @description: 上传自定义模版
 */
export function customizeStencil(params: { file: any }) {
  return defHttp.post({
    url: Api.customizeStencil,
    params,
    headers: {
      'Content-type': 'multipart/form-data;charset=UTF-8',
    },
    timeout: 60 * 1000,
  })
}

/**
 * @description: 下单
 */
export function createAiBoxOrder(params: {
  file: any
  originalImg: string
  stencilId: string
  type: number
}) {
  return defHttp.post({
    url: Api.createAiBoxOrder,
    params,
    headers: {
      'Content-type': 'multipart/form-data;charset=UTF-8',
    },
    timeout: 60 * 1000,
  })
}

/**
 * @description: 自定义换脸下单
 */
export function newCreateAiBoxOrder(params: {
  file: any
  orderNo: string
  stencilId: string
  type: number
}) {
  return defHttp.post({
    url: Api.newCreateAiBoxOrder,
    params,
    headers: {
      'Content-type': 'multipart/form-data;charset=UTF-8',
    },
    timeout: 60 * 1000,
  })
}

/**
 * @description: 获取ai入口配置
 */
export function aiEntranceConfig() {
  return defHttp.get({
    url: Api.aiEntranceConfig,
  })
}
