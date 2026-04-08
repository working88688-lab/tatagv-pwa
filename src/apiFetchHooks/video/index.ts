/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/apiFetchHooks/video/index.ts
 * @Date: 2021-09-10 22:26:14
 * @Description:
 */
import type { VideoDetailType } from '/@/models/video/play'
import type { VideoType, VideoTagType } from '/@/models/video'

import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { VideoPayTypeEnum, VideoSortEnum } from '/@/enums/videoEnum'
import { BloggerCollectionType } from '/@/models/blogger/index'

/**
 * @description: 所有api接口
 * @enum
 * @property {string} Api.getVideosByClassifyAndTag 根据标签,分类,排序规则获取视频
 * @property {string} Api.getVideoInfoById 根据视频 id 获取视频详情
 * @property {string} Api.getVideoByTitle 根据标题查询视频
 * @property {string} Api.getVideoByChoice 根据合集查询视频
 */
enum Api {
  /** 根据标签,分类,排序规则获取视频的接口 */
  getVideosByClassifyAndTag = `/video/getVideos`,
  /** 根据视频 id 获取视频详情的接口 */
  getVideoInfoById = `/video/getVideoById`,
  /** 根据标题查询视频的接口 */
  getVideoByTitle = `/video/queryVideoByTitle`,
  /** 根据合集ID获取视频列表 */
  getUserBloggerCollectionVideoListByID = '/video/getBloggerCollectionVideo',
  /** 根据标签查询视频 */
  getVideoByTag = `/video/queryVideoByTag`,
  /** 小视频列表 */
  brushList = '/video/brush/list',
  /** 是否购买过 */
  isBuy = '/video/isPurVideo',
  /** 根据 标签,视频类型,视频标记,最新最热等排序获取视频 */
  queryVideoByTags = '/video/queryVideoByTags',
  /** 视频模版-换一换 */
  queryBatchVideo = '/video/queryBatchVideo',
  /** 首页分类, 最新最热 视频列表 */
  hotAndNew = '/video/getMostVideos',
  /** 首页频道,更多 */
  getStationMore = '/video/getStationMore',
  /** 获取分类下跟随的视频列表 */
  queryClassifyVideos = '/video/classify/getClassifyVideos',
  /** 获取每周推荐 */
  getWeeklyRecByType = '/video/getWeeklyRecByType',
  /** 获取用户作品列表 */
  getUserWorks = '/video/getUserWorks',
  /** 获取个人页用户视频列表 1-精选视频，2-粉丝专属 */
  getUserRecomVideoOrFanGroupVideoList = '/video/getUserVideo',
  /** 获取个人页用户合集列表 */
  getUserBloggerCollectionList = '/blogger/getBloggerCollection',

  /** 添加视频 */
  addVideo = '/video/addVideo',
  /** 获取所有视频标签 */
  getVideoTags = '/video/tags/getVideoTags',
}

const listKey = 'data'
const manual = true
const pageSize = 10
const page = 1
const lastId = 0

/**
 * @description: 获取分类下的视频
 * @param {*}
 * @return {*}
 */
export const useFetchQueryClassifyVideos = ({
  classifyId,
  sortNum,
}: {
  classifyId: number
  /** 1 最新, 2 推荐, 3 逛逛, 4 排行*/
  sortNum: number
}) => {
  const fetchParams = {
    classifyId,
    page,
    pageSize: 20,
    sortNum,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.queryClassifyVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
      isNoMore(r) {
        return r ? r.data?.length < 20 : true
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
 * @description: 首页,频道,更多视频
 * @param {*}
 * @return {*}
 */
export const useFetchStationVideoMore = (stationId: number) => {
  const fetchParams = reactive({
    stationId,
    page,
    pageSize: 16,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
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
      data: VideoType[]
    }>({
      url: Api.getStationMore,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data.length < 16 : false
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
 * @description: 首页最新,最热视频
 * @param {object} param1
 * @return {*}
 */
export const fetchHomePageHotAndNew = ({ type }: { type: 1 | 2 }) => {
  const fetchParams = reactive({
    page,
    pageSize,
    type,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{ domain: string; data: VideoType[] }>({
      url: Api.hotAndNew,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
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
    }),
  }
}

/** 所有分类页面,获取视频 */
export const useQueryVideoByTags = ({
  sort,
  tagTitles,
  videoType,
}: {
  sort: VideoSortEnum.默认 | VideoSortEnum.最新 | VideoSortEnum.播放最多 | VideoSortEnum.收藏最多
  tagTitles: string[]
  videoType: VideoPayTypeEnum.付费视频 | VideoPayTypeEnum.VIP视频 | VideoPayTypeEnum.普通视频
}) => {
  const fetchParams = reactive({
    page,
    pageSize,
    sort,
    tagTitles,
    videoType,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.post<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.queryVideoByTags,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      // manual,
      isNoMore(r) {
        return r ? r.data.length < pageSize : false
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
 * @description 是否购买过
 */
export const useIsBuyVideo = (params: { videoId: number }) => {
  const fetch = () => {
    return defHttp.get<{
      purVideo: boolean
      videoId: number
    }>({
      url: Api.isBuy,
      params,
    })
  }
  return fetch()
}

/**
 * @description:根据标签,分类,排序规则获取视频列表
 */
/**
 * @description: 根据分类,标签,获取视频
 */
export const useFetchVideoByClassifyAndTag = ({
  classifyId,
  sortBy,
  tags,
  videoType,
}: {
  /** 分类的id */
  classifyId: number | string
  /** 视频排序规则 */
  sortBy?: number
  /** 标签列表 */
  tags?: number[]
  videoType?: number
}) => {
  const fetchParams = reactive({
    lastId,
    pageSize,
    classifyId,
    sortBy,
    tags,
    videoType,
  })

  const fetch = (returnData?: {
    data: {
      /** 资源域名 */
      domain: string
      /** 视频列表 */
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.lastId = returnData.dataList[returnData.dataList.length - 1].videoId
    } else {
      fetchParams.lastId = lastId
    }

    return defHttp.post<{
      /** 资源域名 */
      domain: string
      /** 视频列表 */
      data: VideoType[]
    }>({
      url: Api.getVideosByClassifyAndTag,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore: (r) => (r ? r.data.length < fetchParams.pageSize : false),
      formatResult: ({ domain, data }) => ({
        domain,
        data: splicingDomainByArray(domain, data),
      }),
    }),
  }
}

/**
 * @description: 获取视频详情
 */
export const useFetchVideoDetailById = () =>
  useRequest(
    (params: { videoId: number | string }) =>
      defHttp.get<VideoType>({
        url: Api.getVideoInfoById,
        params,
      }),
    { manual }
  )

/**
 * @description: 根据标题查询视频
 */
export function fetchVideoInfoByTitle(params: { lastId: number; pageSize: number; title: string }) {
  return
}
/**
 * @description: 根据标题查询视频
 */
export const useFetchVideoInfoByTitle = ({ title }: { title: string }) => {
  const fetchParams = reactive({
    page,
    pageSize,
    title,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      videoList: VideoType[]
      gassLikes: VideoType[]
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
      videoList: VideoType[]
      gassLikes: VideoType[]
    }>({
      url: Api.getVideoByTitle,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'videoList',
      isNoMore: (r) => (r ? r.videoList?.length < fetchParams.pageSize : false),
      formatResult: ({ domain, videoList, gassLikes }) => {
        return {
          domain,
          videoList: splicingDomainByArray(domain, videoList || []),
          gassLikes: splicingDomainByArray(domain, gassLikes || []),
        }
      },
    }),
  }
}

/**
 * @description: 根据标签查询视频
 * @param {*}
 * @return {*}
 */
export const useFetchVideoByTag = (tagTitle: string) => {
  const fetchParams = reactive({
    page,
    pageSize,

    tagTitle,
  })

  const fetch = (returnData?: {
    data: { domain: string; data: VideoType[] }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.post<{ domain: string; data: VideoType[] }>({
      url: Api.getVideoByTag,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    manual,
    ...useLoadMore(fetch, {
      listKey,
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
 * @description: 获取每周推荐
 * @param {*}
 * @return {*}
 */
export const fetchGetWeeklyRecByType = () =>
  useRequest(
    (params: { page: number; pageSize: number; type: number }) =>
      defHttp.get<{
        domain: string
        data: VideoType[]
      }>({
        url: Api.getWeeklyRecByType,
        params,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return splicingDomainByArray(domain, data)
      },
    }
  )

/**
 * @description: 获取每周推荐更多
 * @param {number} type
 * @return {*}
 */
export const fetchGetWeeklyRecByTypeMore = (type: number) => {
  const fetchParams = reactive({
    page,
    pageSize: 20,
    type,
  })

  const fetch = (returnData?: {
    data: { domain: string; data: VideoType[] }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get({
      url: Api.getWeeklyRecByType,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data.length < 20 : false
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
 * @description: 获取用户作品列表
 */
export function fetchUserRecomVideoList(params: {
  page: number
  pageSize: number
  userId: number
  featuredOrFans: number
}) {
  return defHttp.get({
    url: Api.getUserRecomVideoOrFanGroupVideoList,
    params,
  })
}

/**
 * @description: 获取个人页用户视频列表 1-精选视频，2-粉丝专属
 */

export const fetchUserRecomVideoOrFanGroupVideoList = (params: {
  featuredOrFans: number
  userId: number
}) => {
  const fetchParams = reactive({
    pageSize: 10,
    page: 1,
    featuredOrFans: params.featuredOrFans,
    userId: params.userId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.getUserRecomVideoOrFanGroupVideoList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey: 'data',
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 获取合集列表
 */
export const fetchUserBloggerCollectionList = (userId: number) => {
  const fetchParams = reactive({
    pageSize: 10,
    page: 1,
    userId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: BloggerCollectionType[]
    }
    dataList: BloggerCollectionType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: BloggerCollectionType[]
    }>({
      url: Api.getUserBloggerCollectionList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey: 'data',
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 根据合集ID获取视频列表
 */
export const fetchUserBloggerCollectionVideoListByID = (collectionId: number) => {
  const fetchParams = reactive({
    pageSize: 10,
    page: 1,
    collectionId,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: VideoType[]
    }
    dataList: VideoType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }

    return defHttp.get<{
      domain: string
      data: VideoType[]
    }>({
      url: Api.getUserBloggerCollectionVideoListByID,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey: 'data',
      isNoMore: (resData) => (resData ? resData?.data.length < fetchParams.pageSize : false),
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
        }
      },
    }),
  }
}

/**
 * @description: 获取所有视频标签
 */
export const getVideoTags = () =>
  useRequest(() =>
    defHttp.get<{ data: VideoTagType[]; total: number }>({
      url: Api.getVideoTags,
    })
  )

/**
 * @description: 添加视频
 */
export function addVideo(params: {
  bzRecommend: boolean
  checkSum: string
  classify: {
    classifyId: number
    classifyTitle: string
  }
  collectionName: string
  coverImg: string[]
  id: string
  playTime: number
  price: number
  size: number
  tagTitles: string[]
  title: string
  videoMark: number
  videoUrl: string
}) {
  return defHttp.post({
    url: Api.addVideo,
    params,
  })
}
