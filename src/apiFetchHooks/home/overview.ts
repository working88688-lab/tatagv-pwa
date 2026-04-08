/*
 * @Author: zi_qi
 * @Date: 2022-06-22 19:41:10
 * @LastEditors: lichunfeng
 * @LastEditTime: 2022-07-11 15:24:59
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useLoadMore, useRequest } from 'vue-request'

import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'

import { ActressFilterParams, StudioClassType, StudioType } from '/@/models/home/overview'

enum Api {
  /** 关注女优、男优工作室 */
  attentionStudio = `/studio/myAttentionStudio`,
  /** 工作室分类 */
  studioClass = `/studio/getStudioClassifyList`,
  /** 男女优列表 */
  actressList = `/studio/getStudioList`,
  /** 我的关注所有 */
  allAttentionStudio = `/studio/myAttentionAllStudio`,
  /** 工作室、男/女优详情 */
  getStudioDetail = `/studio/getStudioDetail`,
  /** 工作室、男/女优的视频列表 */
  getStudioVideoList = `/studio/getStudioVideoList`,
  /** 获取工作室下面的男/女优 */
  getActressAndMaleByStudioId = `/studio/getActressAndMaleByStudioId`,
  /** 获取订阅票 */
  getTicketList = `/userStudioSubscribe/getTicketList`,
  /** 订阅工作室 男/女优 */
  subscribe = `/userStudioSubscribe/subscribe`,
  /** 关注/取消关注工作室 男/女优 */
  attention = `/studio/attention`,
  /** 获取男/女优写真 */
  getPictureListByStudioId = `/portray/getPictureListByStudioId`,
  /** 获取男/女优小视频 */
  getVideoByStudioId = `/portray/getVideoByStudioId`,
  /** 获取写真详情 */
  getPictureDetailById = `/portray/getPictureDetailById`,
  /** 购买小短片 */
  buyPortrayVideo = `/tran/pur/portrayVideo`,
  /** 上报小短片观看记录 */
  addPortrayVideoReport = `/portray/addReport`,
}

const manual = true

/**  总览我的关注 */
export const useFetchOverAttention = () =>
  useRequest(
    (params: { studioType?: number; type?: number }) =>
      defHttp.get<{
        domain: string
        data: StudioType[]
      }>({
        url: Api.attentionStudio,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

/** 工作室分类列表 */
export const useFetchStudioClass = ({ zoneType }: { zoneType: number }) => {
  const fetchParams = {
    zoneType,
    pageSize: 5,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: StudioClassType[]
    }
    dataList: StudioClassType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: StudioClassType[]
    }>({
      url: Api.studioClass,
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

/** 男女优列表 */
export const useFetchActressList = (params: ActressFilterParams) => {
  const fetchParams = {
    ...params,
    pageSize: 20,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: StudioType[]
    }
    dataList: StudioType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: StudioType[]
    }>({
      url: Api.actressList,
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

/** 我的所有关注列表 */
export const useFetchFocusStudio = (type: number) => {
  const fetchParams = {
    type,
    pageSize: 30,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: StudioType[]
    }
    dataList: StudioType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: StudioType[]
    }>({
      url: Api.allAttentionStudio,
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
 * @description: 获取工作室、男/女优详情
 */
export function getStudioDetail(params: { studioId: number }) {
  return defHttp.get({
    url: Api.getStudioDetail,
    params,
  })
}

/**
 * @description: 获取工作室、男/女优的视频列表
 */
export function getStudioVideoList(params: {
  studioId: number
  page: number
  pageSize: number
  type: number
}) {
  return defHttp.get({
    url: Api.getStudioVideoList,
    params,
  })
}

/**
 * @description: 获取工作室下面的男/女优
 */
export function getActressAndMaleByStudioId(params: {
  studioId: number
  page: number
  pageSize: number
}) {
  return defHttp.get({
    url: Api.getActressAndMaleByStudioId,
    params,
  })
}

/**
 * @description: 获取订阅票
 */
export function getTicketList(params: { studioId: number }) {
  return defHttp.get({
    url: Api.getTicketList,
    params,
  })
}

/**
 * @description: 订阅工作室 男/女优
 */
export function subscribe(params: { studioId: number; type: number }) {
  return defHttp.post({
    url: Api.subscribe,
    params,
  })
}

/**
 * @description: 关注工作室 男/女优
 */
export function attention(params: { studioId: number; attention: boolean }) {
  return defHttp.post({
    url: Api.attention,
    params,
  })
}

/**
 * @description: 获取男/女优写真
 */
export function getPictureListByStudioId(params: {
  studioId: number
  page: number
  pageSize: number
}) {
  return defHttp.get({
    url: Api.getPictureListByStudioId,
    params,
  })
}

/**
 * @description: 获取男/女优小视频
 */
export function getVideoByStudioId(params: { studioId: number; page: number; pageSize: number }) {
  return defHttp.get({
    url: Api.getVideoByStudioId,
    params,
  })
}

/**
 * @description: 获取写真详情
 */
export function getPictureDetailById(params: { portrayPicId: number }) {
  return defHttp.get({
    url: Api.getPictureDetailById,
    params,
  })
}

/**
 * @description: 购买小短片
 */
export function buyPortrayVideo(params: { portrayVideoId: number }) {
  return defHttp.post({
    url: Api.buyPortrayVideo,
    params,
  })
}

/**
 * @description: 上报小短片观看记录
 */
export function addPortrayVideoReport(params: { portrayVideoId: number }) {
  return defHttp.post({
    url: Api.addPortrayVideoReport,
    params,
  })
}
