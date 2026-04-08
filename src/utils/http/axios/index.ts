// axios配置  可自行根据项目进行更改，只需更改该文件即可，其他文件可以不动
// The axios configuration can be changed according to the project, just change the file, other files can be left unchanged

import type { AxiosResponse } from 'axios'
import type { RequestOptions, Result } from './types'
import type { AxiosTransform, CreateAxiosOptions } from './axiosTransform'

import { VAxios } from './Axios'
import { checkStatus } from './checkStatus'

import { useGlobSetting } from '/@/hooks/setting'

import { RequestEnum, ResultEnum, ContentTypeEnum } from '/@/enums/httpEnum'

import { isString } from '/@/utils/is'

import { setObjToUrlParams, deepMerge } from '/@/utils'
import { errorStore } from '/@/store/modules/error'
import { errorResult } from './const'
import { createNow, formatRequestDate } from './helper'
import { Toast, Dialog } from 'vant'
import md5 from 'crypto-js/md5'
import { decrypt } from '../../decrypt'
import { isDevMode } from '/@/utils/env'

import { appStore } from '/@/store/modules/app'

const globSetting = useGlobSetting()
const prefix = globSetting.urlPrefix

/**
 * @description: 数据处理，方便区分多种处理方式
 */
const transform: AxiosTransform = {
  /**
   * @description: 处理请求数据
   */
  transformRequestHook: (res: AxiosResponse<Result>, options: RequestOptions) => {
    const { isTransformRequestResult } = options

    const { data: responseData } = res

    if (!responseData) {
      // return '[HTTP] Request has no return value';
      return Promise.reject(new Error('网络错误'))
    }

    if (!isTransformRequestResult) {
      return responseData
    }

    //  这里 code，result，message为 后台统一的字段，需要在 types.ts内修改为项目自己的接口返回格式
    const { code, msg: message, data, encData } = responseData

    // 错误的时候返回
    const result = encData
      ? {
          code,
          msg: message,
          data: decrypt(encData),
        }
      : responseData

    // 这里逻辑可以根据项目进行修改
    const hasSuccess = result && Reflect.has(result, 'code') && code === ResultEnum.SUCCESS
    if (!hasSuccess) {
      if (message) {
        // errorMessageMode=‘modal’的时候会显示modal错误弹窗，而不是消息提示，用于一些比较重要的错误
        if (options.errorMessageMode === 'modal') {
          Dialog.alert({
            title: `错误提示`,
            message,
          })
        } else if (options.errorMessageMode === 'message') {
          Toast.fail(message)
        }
      }
      Promise.reject(new Error(message))
      return errorResult
    }

    if (isDevMode()) {
      console.log(result)
    }

    // 接口请求成功，直接返回结果
    if (code === ResultEnum.SUCCESS) {
      return result.data
    }

    // 接口请求错误，统一提示错误信息
    if (code === ResultEnum.ERROR) {
      if (message) {
        Toast.fail(message)
        Promise.reject(new Error(message))
      } else {
        const msg = '操作失败,系统异常!'
        Toast.fail(msg)
        Promise.reject(new Error(msg))
      }
      return errorResult
    }
    // 登录超时
    if (code === ResultEnum.TIMEOUT || code === ResultEnum.EXPIRED) {
      const timeoutMsg = '登录超时,请重新登录!'
      Dialog.alert({
        title: '操作失败',
        message: timeoutMsg,
      })
      Promise.reject(new Error(timeoutMsg))
      return errorResult
    }
    return errorResult
  },

  // 请求之前处理config
  beforeRequestHook: (config, options) => {
    const { apiUrl, joinPrefix, joinParamsToUrl, formatDate, joinTime = true } = options

    if (joinPrefix) {
      config.url = `${prefix}${config.url}`
    }

    if (apiUrl && isString(apiUrl)) {
      if (config.url?.indexOf('/file/upload/') === -1) config.url = `${apiUrl}${config.url}`
    }
    const params = config.params || {}
    if (config.method?.toUpperCase() === RequestEnum.GET) {
      if (!isString(params)) {
        // 给 get 请求加上时间戳参数，避免从缓存中拿数据。
        config.params = Object.assign(params || {}, createNow(joinTime, false))
      } else {
        // 兼容restful风格
        config.url = config.url + params + `${createNow(joinTime, true)}`
        config.params = undefined
      }
    } else {
      if (!isString(params)) {
        formatDate && formatRequestDate(params)
        config.data = params
        config.params = undefined
        if (joinParamsToUrl) {
          config.url = setObjToUrlParams(config.url as string, config.data)
        }
      } else {
        // 兼容restful风格
        config.url = config.url + params
        config.params = undefined
      }
    }

    return config
  },

  /**
   * @description: 请求拦截器处理
   */
  requestInterceptors: (config) => {
    // 请求之前处理config
    const token = appStore.getTokenState
    const t = `${Date.now()}`
    const s = t.slice(3, 8)
    config.headers.t = t
    config.headers.s = md5(s)
    if (token && config.url !== '/api/user/h5/register') {
      // jwt token
      config.headers.Authorization = token
    }
    if (config.url?.indexOf('api/file/') != -1) {
      config.url = config.url?.replace('api/', '')
    }

    config.headers['User-Mark'] = 'xhp'
    config.headers['deviceId'] = appStore.getDeviceId
    return config
  },

  /**
   * @description: 响应错误处理
   */
  responseInterceptorsCatch: (error: any) => {
    errorStore.setupErrorHandle(error)
    const { response, code, message } = error || {}
    if (
      response.data.code === 200 &&
      response.headers['refresh-authorization'] &&
      response.status === 301
    ) {
      const rtoken = response.headers['refresh-authorization']
      appStore.commitTokenState(rtoken)
      appStore.updateUserBaseInfo(false)

      return
    }
    const msg: string = response?.data?.msg ?? response?.data?.message ?? ''
    const err: string = error?.toString?.() ?? ''
    const status: number = response?.status ?? 502
    const responseCode: number = response?.data?.code

    if (responseCode && [1001, 1002, 1003].includes(responseCode)) {
      appStore.resumeAllState()
      return
    }

    try {
      if (code === 'ECONNABORTED' && message.indexOf('timeout') !== -1) {
        Toast('接口请求超时,请刷新页面重试!')
      }
      if (err?.includes('Network Error')) {
        Dialog.alert({
          title: `网络错误`,
          message: `请检查您的网络连接是否正常!`,
        })
      }
    } catch (error) {
      // @ts-ignore
      throw new Error(error)
    }

    checkStatus(status, msg)
    return Promise.reject(error)
  },
}

export function createAxios(opt?: Partial<CreateAxiosOptions>) {
  return new VAxios(
    deepMerge(
      {
        timeout: 30 * 1000,
        // 基础接口地址
        // baseURL: globSetting.apiUrl,
        // 接口可能会有通用的地址部分，可以统一抽取出来
        prefixUrl: prefix,
        headers: {
          'Content-Type': ContentTypeEnum.JSON,
        },
        // 如果是form-data格式
        // headers: { 'Content-Type': ContentTypeEnum.FORM_URLENCODED },
        // 数据处理方式
        transform,
        // 配置项，下面的选项都可以在独立的接口请求中覆盖
        requestOptions: {
          // 默认将prefix 添加到url
          joinPrefix: true,
          // 需要对返回数据进行处理
          isTransformRequestResult: true,
          // post请求的时候添加参数到url
          joinParamsToUrl: false,
          // 格式化提交参数时间
          formatDate: true,
          // 消息提示类型
          errorMessageMode: 'message',
          // 接口地址
          apiUrl: globSetting.apiUrl,
          //  是否加入时间戳
          joinTime: true,
          // 忽略重复请求
          ignoreCancelToken: true,
        },
      },
      opt || {}
    )
  )
}

export const defHttp = createAxios()

// other api url
// export const otherHttp = createAxios({
//   requestOptions: {
//     apiUrl: 'xxx',
//   },
// });
