import { useLoadMore, useRequest } from 'vue-request'
import { defHttp } from '/@/utils/http/axios'
import { reactive, computed } from 'vue'
import { splicingDomainByArray, splicingDomainByObject } from '/@/utils'
import { HotGameType } from '/@/models/hotGames'
import { appStore } from '/@/store/modules/app'

const imageDomain = computed(() => appStore.getBaseImageDomain)

/**
 * @description api接口地址
 * @enum
 */
enum API {
  /** 购买游戏 */
  buyGame = '/adultgame/buyGame',
  /** 获取热门游戏列表 */
  getHotGamesList = '/adultgame/getGameList',
  /** 获取热门游戏换一换游戏列表 */
  getSwitchHotGamesList = '/adultgame/getChangeGameList',
  /** 游戏详情 */
  getGameInfo = '/adultgame/gameDetail',
  /** 购买的游戏列表 */
  boughtGameList = '/adultgame/buyGameRecord'
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'



/**
 * @description: 获取购买的游戏列表
 */

export const boughtGameListReq = () => {
  const fetchParams = reactive({
    page,
    pageSize,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: HotGameType[]
    }
    dataList: HotGameType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: HotGameType[]
    }>({
      url: API.boughtGameList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      isNoMore(r) {
        return r ? r.data?.length < pageSize : false
      },
      formatResult(data) {
        return data
      },
    }),
  }
}
/**
 * @description: 获取热门游戏列表
 * @param {number} gameName 游戏名关键字
 * @return {*}
 */
export const fetchHotGamesList = (params?: { pageItemSize?: number; gameName?: string }) => {
  const fetchParams = reactive({
    page,
    pageSize: params?.pageItemSize ?? pageSize,
    gameName: params?.gameName,
  })

  const fetch = (returnData?: {
    data: {
      domain: string
      data: HotGameType[]
    }
    dataList: HotGameType[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = page
    }

    return defHttp.get<{
      domain: string
      data: HotGameType[]
    }>({
      url: API.getHotGamesList,
      params: fetchParams,
    })
  }

  return {
    fetchParams,
    ...useLoadMore(fetch, {
      listKey,
      manual,
      isNoMore(r) {
        return r ? r.data?.length < pageSize : false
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
 * @description: 获取热门游戏换一换游戏列表
 * @return {*}
 */

export const fetchSwitchHotGamesList = () =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: HotGameType[] }>({
        url: API.getSwitchHotGamesList,
      }),
    {
      manual,
      formatResult({ domain, data }) {
        return {
          domain,
          data: splicingDomainByArray(domain, data),
        }
      },
    }
  )

/**
 * @description:  游戏详情
 */
export const getGameInfo = (id: number | string) =>
  useRequest(
    () =>
      defHttp.get<HotGameType>({
        url: API.getGameInfo,
        params: {
          id,
        },
      }),
    {
      manual: false,
      formatResult(resData) {
        return splicingDomainByObject(imageDomain.value, resData)
      },
    }
  )

/**
 * @description:  购买游戏
 */
export const fetchBuyGame = (gameId: number) =>
  useRequest(
    () =>
      defHttp.post<HotGameType>({
        url: API.buyGame,
        params: {
          gameId,
        },
      }),
    {
      manual,
      formatResult(resData) {
        return splicingDomainByObject(imageDomain.value, resData)
      },
    }
  )
