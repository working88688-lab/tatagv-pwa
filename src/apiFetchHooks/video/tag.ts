/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/apiFetchHooks/video/tag.ts
 * @Date: 2021-09-10 18:14:43
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-23 20:54:06
 * @Description:
 */
import { useRequest } from 'vue-request'
import type { VideoBaseTagType } from '/@/models/video/baseTag'
import type { ClassifyType } from '/@/models/classify'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 获取所有标签 */
  allTags = `/video/tags/getAllTags`,
  /** 根据分类获取标签 */
  classifyTags = `/video/tags/getTagsByClassify`,
}

/**
 * @description: 获取所有标签
 */
export const useGetAllVideoTags = () =>
  useRequest(
    () =>
      defHttp.get<{
        data: VideoBaseTagType[]
      }>({
        url: Api.allTags,
      }),
    {
      formatResult({ data }) {
        return data
      },
    }
  )

/**
 * @description: 根据分类获取标签
 */
export const useFetchVideoTagsByClassify = () =>
  useRequest(
    (params: { classifyId: string | number }) =>
      defHttp.get<{
        data: VideoBaseTagType[]
      }>({
        url: Api.classifyTags,
        params,
      }),
    { manual: true }
  )
