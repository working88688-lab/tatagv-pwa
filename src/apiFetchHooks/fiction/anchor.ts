/*
 * @Author: yin_shi_1251
 * @FilePath: /taose/src/apiFetchHooks/fiction/anchor.ts
 * @Date: 2021-10-20 23:17:59
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-08 16:59:03
 * @Description:
 */
import { useRequest } from 'vue-request'
import type { AnchorType } from '/@/models/fiction/anchor'
import { defHttp } from '/@/utils/http/axios'

/**
 * @description: 所有api接口
 * @enum
 * @property {string} Api.fictionAnchorBaseInfo 获取主播详情
 * @property {string} Api.fictionAttentionAnchor 关注主播
 *
 */
enum Api {
  /** 获取主播详情 */
  fictionAnchorBaseInfo = `/fiction/anchor/getFictionAnchorDetail`,
  /** 关注主播 */
  fictionAttentionAnchor = `/fiction/attention/anchor/submit`,
}

const manual = true

/**
 * @description: 获取主播详情
 */
export const useFetchFictionAnchorBaseInfo = (params: { anchorId: number }) =>
  useRequest(() =>
    defHttp.get<AnchorType>({
      url: Api.fictionAnchorBaseInfo,
      params,
    })
  )

/**
 * @description:关注(取消关注)主播
 */
export const useFetchFictionAttentionAnchor = (params: {
  anchorId: number
  isAttention: boolean
}) =>
  useRequest(() =>
    defHttp.post<AnchorType>({
      url: Api.fictionAttentionAnchor,
      params,
    })
  )
