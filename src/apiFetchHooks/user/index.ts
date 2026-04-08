/*
 * @Author: zi_qi
 * @Date: 2022-10-17 20:22:24
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-08 22:06:41
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { BloggerType, PhotoType, VideoType, PushVideoUserType } from '/@/models/video'
import { ErrorMessageMode } from '/@/utils/http/axios/types'
enum Api {
  /** 获取用户详情视频的接口 */
  getVideosByuserId = `/video/queryPersonVideoByType`,
  /** 获取用户图片的接口 */
  getPhotoByuserId = `/portray/getPictureList`,
  /** 关注/取关博主 */
  attention = `/bloggerAttention/attention`,
  /** 免费视频列表 */
  freeVideos = `/shortVideo/queryAll`,
  /** 博主列表 */
  bloggerList = `/blogger/list`,
  /** 关注列表 */
  attenList = `/blogger/attention/list`,
  /** 打赏 */
  reward = `/blogger/reward`,

  /** 获取发片用户列表 */
  getPushVideoUser = `/user/getPushVideoUser`,
  /** 获取用户审核列表 */
  userreviewVideos = '/video/userBeAuditVideo',
  /** 删除审核失败的视频列表 */
  deletevideos = '/video/delAuditFailVideo',

  /** 删除审核失败的视频列表 */
  deletecolelctionvideos = '/video/removeCollection',
}

const listKey = 'data'
const manual = true
const pageSize = 10
const page = 1

/** 打赏 */
export const useFetchUserReward = () =>
  useRequest(
    (params: {
      gold: number

      toUserId: number
    }) =>
      defHttp.post({
        url: Api.reward,
        params,
      }),
    {
      manual,
    }
  )

/** 关注博主列表 */
export const useFetchAttenList = () => {
  const fetchParams = {
    page,
    pageSize: 30,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: BloggerType[]
    }
    dataList: BloggerType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: BloggerType[]
    }>({
      url: Api.attenList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

/** 获取用户视频 */
export const useFetchfreeVideos = () => {
  const fetchParams = {
    page,
    pageSize: 20,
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
      url: Api.freeVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

/** 获取博主列表 */
export const useFetchBloggers = () => {
  const fetchParams = {
    page: 2,
    pageSize: 6,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: BloggerType[]
    }
    dataList: BloggerType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 2
    }
    return defHttp.get<{
      domain: string
      data: BloggerType[]
    }>({
      url: Api.bloggerList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

/** 获取博主列表 */
export const useFetchBloggersmore = () => {
  const fetchParams = {
    page: 1,
    pageSize: 30,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: BloggerType[]
    }
    dataList: BloggerType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: BloggerType[]
    }>({
      url: Api.bloggerList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

export const useFetchAttenuser = () =>
  useRequest(
    (params: {
      attention: boolean

      toUserId: number
    }) =>
      defHttp.post({
        url: Api.attention,
        params,
      }),
    {
      manual,
    }
  )

/** 获取用户审核的视频
 * status  1 ing 2 denied
 * videoMark 1 长 2 短
 */
export const reviewVideoListReq = (params: {
  userId: number
  videoMark: number
  pageSize: number
  status: number
}) => {
  const fetchParams = {
    page,
    ...params,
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
      url: Api.userreviewVideos,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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
 * @description: 删除审核失败的视频
 */
export function deleteVideosReq(
  params: { videoId: number[] },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.deletevideos,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/**
 * @description: 移除合集里的视频
 */
export function deleteCollectionVideosReq(
  params: { videoId: number[]; collectionId: number },
  errorMessageMode: ErrorMessageMode = 'modal'
) {
  return defHttp.post(
    {
      url: Api.deletecolelctionvideos,
      params,
    },
    {
      errorMessageMode,
    }
  )
}

/** 获取用户视频 */
export const useFetchUserVideos = (params: {
  userId?: number
  videoMark?: number
  collectionName?: string
  pageSize: number
  title?: string
}) => {
  const fetchParams = {
    page,
    ...params,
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
      url: Api.getVideosByuserId,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

/** 获取用户图片 */
export const useFetchUserPhotos = (userId?: number) => {
  const fetchParams = {
    page,
    pageSize: 20,
    userId,
  }
  const fetch = (r?: {
    data: {
      domain: string
      data: PhotoType[]
    }
    dataList: PhotoType[]
  }) => {
    if (r?.dataList?.length) {
      fetchParams.page += page
    } else {
      fetchParams.page = page
    }
    return defHttp.get<{
      domain: string
      data: PhotoType[]
    }>({
      url: Api.getPhotoByuserId,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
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

/** 获取发片用户 */

export const getPushVideoUser = () => {
  const fetchParams = reactive({
    page,
    pageSize: 10,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: PushVideoUserType[]
    }
    dataList: PushVideoUserType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: PushVideoUserType[]
    }>({
      url: Api.getPushVideoUser,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
      isNoMore(r) {
        return r ? r.data?.length < fetchParams.pageSize : false
      },
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
          domain,
        }
      },
    }),
  }
}
