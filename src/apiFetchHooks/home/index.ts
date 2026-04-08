/*
 * @Author: zi_qi
 * @Date: 2023-03-02 19:00:47
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 16:38:41
 * @Description:
 */
/*
 * @Author: zi_qi
 * @Date: 2022-06-20 17:37:55
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 20:31:38
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useLoadMore, useRequest } from 'vue-request'
import { ChoiceType, ClassifyType, CollectType, StationType } from '/@/models/home'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { VideoType } from '/@/models/video'
import { StudioType } from '/@/models/home/overview'
import { reactive } from 'vue'

enum Api {
  /** 分类 */
  classify = `/video/classifyList`,
  /** 分类id查询视频 */
  classifyVideo = `/video/getClassifyVideos`,
  /** 博主关注 */
  bloggerAtten = `/bloggerAttention/attention`,
  /** 博主取消关注 */
  bloggerUnAtten = `/bloggerAttention/attention/cancel`,
  /** 关注博主的视频 */
  attenVideos = `/video/attentionUserVideo`,
  /** 精彩专题更多 */
  choiceMore = `/video/choice/list`,
  /** 专题详情 */
  choiceInfo = `/video/queryVideoByChoice`,
  /** 用户合集 */
  userCollect = `/bloggerCollection/queryCollectionByUser`,
  /** 收藏合集 */
  collectColl = `/bloggerCollection/likeCancel`,
  /************************* */
  /** 每日推荐 */
  remday = `/station/getNewVideos`,
  /** 推荐页频道 */
  station = `/station/stations`,
  /** 电影、电视剧推荐 */
  rrRem = `/station/getRecommend`,
  /** 获取电影电视剧分类视频 */
  moiveclassifyVideo = `/video/getClassifyWithVideo`,
  /** 我的关注频道 */
  attenStation = `/studio/myAttentionStation`,
  /** 优先展示排序 */
  sort = `/studio/prioritySort`,
  /** 频道更多 */
  stationMore = `/station/getStationMore`,
  /** 我的关注更多视频 */
  stationVideos = `/studio/myAttentionStudioVideo`,
  /** 首页模块及SVIP模块推荐频道视频列表 */
  getRecommendStationVideoList = 'station/getStation',
  /** 根据分类Id查询视频 */
  classifyVideos = `/video/getRecVideoByClassify`,
  /** 情色推荐 */
  eroticList = `/station/getEroticList`,
  /** 折扣倒计时弹窗 */
  timerDiscount = `/deduct/type`,
}

const manual = true

/** 合集收藏 */
export const useFetchCollectColl = () =>
  useRequest(
    (params: { collectionId: number; likeFlag: boolean }) =>
      defHttp.post({
        url: Api.collectColl,
        params,
      }),
    {
      manual,
    }
  )

/**
 * @description: 获取合集详情、用户合集
 */
export const useFetchUserCollect = (params: {
  userId?: number
  collectionName: string
  videoMark?: number
}) =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: CollectType[] }>({
        url: Api.userCollect,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

/** 用户合集 */
export const useFetchChoiceList = ({
  userId,
  collectionName,
  videoMark,
}: {
  userId?: number
  collectionName?: string
  videoMark?: number
}) => {
  const fetchParams = {
    userId,
    videoMark,
    collectionName,
    pageSize: 10,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: CollectType[]
    }
    dataList: CollectType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: CollectType[]
    }>({
      url: Api.userCollect,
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

/** 专题视频 */
export const useFetchChoiceVideos = ({
  sortType,
  choiceId,
}: {
  sortType: number
  choiceId: number
}) => {
  const fetchParams = {
    choiceId,
    pageSize: 20,
    page: 1,
    sortType,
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
      url: Api.choiceInfo,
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

/** 精彩专题更多 */
export const useFetchChoiceMore = () => {
  const fetchParams = {
    pageSize: 20,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: ChoiceType[]
    }
    dataList: ChoiceType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: ChoiceType[]
    }>({
      url: Api.choiceMore,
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

/** 个人关注博主视频 */
export const useFetchAttenvideos = () => {
  const fetchParams = {
    pageSize: 5,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      attentionList: VideoType[]
      recommendList: VideoType[]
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
      attentionList: VideoType[]
      recommendList: VideoType[]
    }>({
      url: Api.attenVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'attentionList',
      isNoMore(r) {
        return r ? r.attentionList?.length < fetchParams.pageSize : true
      },
      formatResult({ domain, attentionList, recommendList }) {
        return {
          domain,
          attentionList: splicingDomainByArray(domain, attentionList),
          recommendList: splicingDomainByArray(domain, recommendList),
        }
      },
    }),
  }
}

/** 关注 */
export const useFetchBloogerAtten = () =>
  useRequest(
    (params: { toUserId: number }) =>
      defHttp.post({
        url: Api.bloggerAtten,
        params,
      }),
    {
      manual,
    }
  )
/** 取消关注 */
export const useFetchBloogerUnAtten = () =>
  useRequest(
    (params: { toUserId: number }) =>
      defHttp.post({
        url: Api.bloggerUnAtten,
        params,
      }),
    {
      manual,
    }
  )

/** 分类 */
export const useFetchHomeClassify = () =>
  useRequest(
    () =>
      defHttp.get<ClassifyType[]>({
        url: Api.classify,
      }),
    {
      manual,
    }
  )

/** 分类Id查询视频 */
export const useFetchVideoByClassifyId = (classifyId: number) => {
  const fetchParams = {
    classifyId,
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
      url: Api.classifyVideos,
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

/** 排序 */
export const useFetchPrioritySort = () =>
  useRequest(
    (params: { sortData: number[] }) =>
      defHttp.post({
        url: Api.sort,
        params,
      }),
    {
      manual,
    }
  )

/**  电影电视剧推荐 */
export const useFetchHomerrRem = () =>
  useRequest(
    (params: { zoneType: number; categoryType: number }) =>
      defHttp.get<{
        domain: string
        data: VideoType[]
      }>({
        url: Api.rrRem,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByObject(domain, data[0] ? data[0] : ({} as VideoType))
      },
    }
  )
/**  我的关注频道 */
export const useFetchAttenStation = () =>
  useRequest(
    () =>
      defHttp.get<{
        domain: string
        data: VideoType[]
      }>({
        url: Api.attenStation,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )
/** 频道 */
export const useFetchHomeStation1 = () =>
  useRequest(
    (params: { classifyId?: number; position?: number }) =>
      defHttp.get<{
        domain: string
        data: StationType[]
      }>({
        url: Api.station,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByObject(domain, data),
        }
      },
    }
  )
/** 分页 */
export const useFetchHomeStation2 = (classifyId: number, position: number) => {
  const fetchParams = {
    classifyId,
    pageSize: 5,
    page: 1,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: StationType[]
    }
    dataList: StationType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: StationType[]
    }>({
      url: Api.station,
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
 @description: 首页模块及SVIP模块推荐频道视频列表
 * @param {position} 位置：1-SVIP 2-首页
 * @return {*}
 */

export const useFetchHomeAndSVIPRecommendStation = () =>
  useRequest(
    (params: { position: number }) =>
      defHttp.get<{
        domain: string
        data: StationType[]
      }>({
        url: Api.getRecommendStationVideoList,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByObject(domain, data),
        }
      },
    }
  )

/** 推荐 */
export const useFetchHomeRemday = () => {
  const fetchParams = {
    pageSize: 5,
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
      url: Api.remday,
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

/** 分类查询视频 */
export const useFetchClassVideo = ({
  sortType,
  classifyId,
}: {
  classifyId: number
  sortType: number
}) => {
  const fetchParams = {
    classifyId,
    pageSize: 5,
    page: 1,
    sortType,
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
      url: Api.classifyVideo,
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

/** 频道更多 */
export const useStationMore = (stationId: number) => {
  const fetchParams = reactive({
    stationId,
    pageSize: 20,
    page: 1,
  })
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
      url: Api.stationMore,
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

/** 我的关注更多视频 */
export const useFetchMyAttenVideos = () => {
  const fetchParams = {
    pageSize: 10,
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
      url: Api.stationVideos,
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
