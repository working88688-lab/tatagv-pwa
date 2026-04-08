/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/enums/socketEnum.ts
 * @Date: 2022-03-17 22:14:40
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-18 18:25:24
 * @Description:
 */
export enum SocketStatusEnum {
  Offline,
  Online,
}
/**
 * @description: 所有的聊天类型
 */
export enum ChatMsgTypeEnum {
  // 文本
  Text = 1,
  // 图片
  Image,
  // 卡片 --只接收,不发送
  Card,
  // 预定 -- 只发送,不接收
  Reservation,
  // 离线
  // Offline,
  Video,
}

export enum socketEventEnum {
  // 聊天
  CHAT = 'CHAT',
  // 用户动作
  ACTION = 'ACTION',
  // 离线
  OFFLINE = 'OFFLINE',
  // 链接
  CONNECT = 'connect',
  // 链接异常
  CONNECT_ERROR = 'connect_error',
  // 链接断开
  DISCONNECT = 'disconnect',
}
