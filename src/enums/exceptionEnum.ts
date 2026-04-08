/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/enums/exceptionEnum.ts
 * @Date: 2021-09-06 12:06:47
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-06 12:08:10
 * @Description:
 */
/**
 * @description: Exception related enumeration
 */
export enum ExceptionEnum {
  // page not access
  // 页面无法访问
  PAGE_NOT_ACCESS = 403,

  // page not found
  // 页面没有找到
  PAGE_NOT_FOUND = 404,

  // error
  // 服务器错误
  ERROR = 500,

  // net work error
  // 网络错误
  NET_WORK_ERROR = 10000,

  // No data on the page. In fact, it is not an exception page
  // 页面上没有数据。 其实不是异常页面
  PAGE_NOT_DATA = 10100,
}

export enum ErrorTypeEnum {
  VUE = 'vue',
  SCRIPT = 'script',
  RESOURCE = 'resource',
  AJAX = 'ajax',
  PROMISE = 'promise',
}
