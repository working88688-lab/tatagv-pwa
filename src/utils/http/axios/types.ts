/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/http/axios/types.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-11 12:29:22
 * @Description:
 */
export type ErrorMessageMode = 'none' | 'modal' | 'message' | undefined

export interface RequestOptions {
  // Splicing request parameters to url
  // 将请求参数拼接到url
  joinParamsToUrl?: boolean
  // Whether to join url
  // 是否加入前缀url
  joinPrefix?: boolean
  // Format request parameter time
  // 格式请求参数时间
  formatDate?: boolean
  //  Whether to process the request result
  // 是否处理请求结果
  isTransformRequestResult?: boolean
  // Interface address, use the default apiUrl if you leave it blank
  // 接口地址，留空使用默认的apiUrl
  apiUrl?: string
  // Error message prompt type
  // 错误信息提示类型
  errorMessageMode?: ErrorMessageMode
  // Whether to add a timestamp
  // 是否添加时间戳
  joinTime?: boolean
  // 是否忽略取消令牌
  ignoreCancelToken?: boolean
}

export interface Result<T = any> {
  code: number
  type: 'success' | 'error' | 'warning'
  msg: string
  data: T
  encData: string
}
