/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/enums/httpEnum.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-12 16:00:49
 * @Description:
 */
/**
 * @description: Request result set
 */
export enum ResultEnum {
  SUCCESS = 200,
  ERROR = 400,
  TIMEOUT = 401,
  EXPIRED = 302,
  TYPE = 'success',
}

/**
 * @description: request method
 */
export enum RequestEnum {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
}

/**
 * @description:  contentTyp
 */
export enum ContentTypeEnum {
  // json
  JSON = 'application/json;charset=UTF-8',
  // form-data qs
  FORM_URLENCODED = 'application/x-www-form-urlencoded;charset=UTF-8',
  // form-data  upload
  FORM_DATA = 'multipart/form-data;charset=UTF-8',
}
