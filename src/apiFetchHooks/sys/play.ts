/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/apiFetchHooks/sys/play.ts
 * @Date: 2021-11-27 20:51:11
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-08 21:44:06
 * @Description:
 */
import { useRequest } from 'vue-request'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 播放上报 */
  addStatisticsTimes = '/video/addStatisticsTimes',
  /** 检查视频能否播放 */
  checkCanWatch = '/video/can/watch',
  /** 小短片 */
  portrayCanWatch = '/portray/canWatch',
}

/**
 * @description: 视频播放,上报
 * @param {*}
 * @return {*}
 */
export const useFetchAddStatisticsTimes = () =>
  useRequest(
    (params: {
      /** 停留时长（秒） */
      duration: number
      /** 观看方式 1:免费次数 2：vip观看 3： 钻石观看 4：试看 */
      lookType: number
      /** 进度(视频看到多少秒) */
      progress: number
      /** 视频id */
      videoId: number
    }) =>
      defHttp.post({
        url: Api.addStatisticsTimes,
        params,
      }),
    {
      manual: true,
    }
  )

/**
 * @description: 检查视频能否播放
 * @param {number} videoId
 * @return {*}
 */
export const useCehckVideoCanPlay = () =>
  useRequest(
    (videoId: number) =>
      defHttp.get<{
        /** 能否观看 */
        canWatch: boolean
        /** 正片地址 */
        previewUrl: string
        /** 预览地址 */
        videoUrl: string
        /** 原因 */
        reasonType: number
        /** andriod地址 */
        playPath: string
      }>({
        url: Api.checkCanWatch,
        params: {
          videoId,
        },
      }),
    {
      manual: true,
    }
  )

/**
 * @description: 检查视频能否播放
 * @param {number} portrayVideoId
 * @return {*}
 */
export const useCehckShortVideoCanPlay = () =>
  useRequest(
    (portrayVideoId: number) =>
      defHttp.get<{
        /** 能否观看 */
        canWatch: boolean
        /** 原因 */
        reasonType: number
      }>({
        url: Api.portrayCanWatch,
        params: {
          portrayVideoId,
        },
      }),
    {
      manual: true,
    }
  )
