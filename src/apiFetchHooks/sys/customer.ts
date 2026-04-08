/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong/src/apiFetchHooks/sys/customer.ts
 * @Date: 2021-11-08 15:36:05
 * @LastEditors: wdz
 * @LastEditTime: 2025-12-02 20:15:19
 * @Description:
 */
import { useRequest } from 'vue-request'
import { defHttp } from '/@/utils/http/axios'

enum Api {
  /** 获取客服地址 */
  customer = '/customer/new/sign',
}

/**
 * @description: 获取客服链接地址
 * @param {*}
 * @return {*}
 */
export const useFetchCustomer = () =>
  useRequest(() =>
    defHttp.get<{
      signUrl: string
    }>({
      url: Api.customer,
    })
  )
