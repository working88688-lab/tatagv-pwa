/*
 * @Author: ZhangXin
 * @Date: 2022-07-05 20:37:54
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-06 10:56:36
 * @FilePath: /occident_app/src/apiFetchHooks/TV/index.ts
 * @Description:
 */

import { defHttp } from '/@/utils/http/axios'
import { useRequest } from 'vue-request'
import { splicingDomainByArray } from '/@/utils'
import { TVVideoType } from '/@/models/TV'

enum API {
  /** 获取TV模块正在播放的视频 */
  getTVPlayingVideo = '/xxtv/getOnXxtvVideo',
  /** 获取TV模块一周每天播放视频列表 */
  getTVWeekDailyPlayVideoList = '/xxtv/getXxtvVideoList',
}

const manual = true
const page = 1
const pageSize = 10
const listKey = 'data'

/**
 * @description: 获取TV模块正在播放的视频
 */
export const fetchTVPlayingVideo = () =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: TVVideoType }>({
        url: API.getTVPlayingVideo,
      }),
    {
      listKey,
    }
  )

/**
 * @description: 获取TV模块一周每天播放视频列表
 * @param {weekDay} 周几：周天-1 周一2 … 周六-7
 */
export const fetchTVWeekDailyPlayVideoList = (weekDay: number) =>
  useRequest(
    () =>
      defHttp.get<{ domain: string; data: TVVideoType[] }>({
        url: API.getTVWeekDailyPlayVideoList,
        params: { weekDay },
      }),
    {
      listKey,
      formatResult({ domain, data }) {
        return {
          data: splicingDomainByArray(domain, data),
        }
      },
    }
  )
