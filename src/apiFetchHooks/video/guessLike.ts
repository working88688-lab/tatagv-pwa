/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/video/guessLike.ts
 * @Date: 2021-09-20 20:36:38
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-02 16:48:36
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { VideoType } from '/@/models/video'

enum Api {
  like = `/video/guessLike`,
}

/**
 * @description: 播放页 ,获取猜你喜欢
 */
export const useFetchGuessLike = (params: { videoId: number }) =>
  useRequest(
    () =>
      defHttp.get<{
        domain: string
        data: VideoType[]
      }>({
        url: Api.like,
        params,
      }),
    {
      formatResult: ({ domain, data }) => splicingDomainByArray(domain, data),
    }
  )
