/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/apiFetchHooks/sys/uploader.ts
 * @Date: 2021-11-08 17:47:41
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-01-03 15:00:53
 * @Description:
 */
import type { ErrorMessageMode } from '/@/utils/http/axios/types'
import type { GetDynamicParams } from '/@/models/sys/square'
import { defHttp } from '/@/utils/http/axios'
import { useRequest, useLoadMore } from 'vue-request'

enum Api {
  /** 文件上传完成 */
  uploadOk = '/file/upload/videoOk',
  /** 图片上传 */
  uploadImg = '/file/upload/multipart/img',
  /** 获取上传凭证 */
  getUpToken = '/file/getUpToken',
}

const manual = true

/**
 * @description: 文件上传完成
 */
export function uploadOk(params: { checkSum: string; id: string; title: string; type?: string }) {
  return defHttp.post({
    url: Api.uploadOk,
    params,
  })
}

/**
 * @description: 文件上传完成
 */
export const useUploadOk = () =>
  useRequest(
    (params: { checkSum: string; id: string; title: string; type?: string }) =>
      defHttp.post({
        url: Api.uploadOk,
        params,
      }),
    { manual }
  )

/**
 * @description: 上传图片
 */
export function uploadImg(params: { file: any }) {
  return defHttp.post({
    url: Api.uploadImg,
    params,
    headers: {
      'Content-type': 'multipart/form-data;charset=UTF-8',
    },
    timeout: 5 * 1000,
  })
}

/**
 * @description: 上传图片
 * @param {*}
 * @return {*}
 */
export const useUploadImg = () =>
  useRequest((params: { file: any }) =>
    defHttp.post({
      url: Api.uploadImg,
      params,
      headers: {
        'Content-type': 'multipart/form-data;charset=UTF-8',
      },
    })
  )

/**
 * @description: 获取上传凭证
 */
export function getUpToken(params: { upType: number }) {
  return defHttp.post({
    url: Api.getUpToken,
    params,
  })
}
