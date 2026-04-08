/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/video/score.ts
 * @Date: 2021-12-08 18:08:53
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-08 18:11:10
 * @Description:
 */
import { reactive } from 'vue'
import { useLoadMore, useRequest } from 'vue-request'
import type { VideoType } from '/@/models/video'
import { splicingDomainByArray } from '/@/utils'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 评分视频 */
  score = `/video/user/score`,
}

export const useScoreVideo = (params: {
  /** 评分 */
  score: number
  /** 视频Id */
  videoId: number
}) =>
  useRequest(() =>
    defHttp.post({
      url: Api.score,
      params,
    })
  )
