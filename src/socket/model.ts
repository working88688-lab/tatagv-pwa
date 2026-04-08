/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/socket/model.ts
 * @Date: 2022-03-18 20:34:52
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-22 21:50:51
 * @Description:
 */
import { SentChatMsg } from '/@/models/chat'
/**
 * @description: 创建-文本-信息聊天数据的函数接收的 params
 */
export interface CreateChatMsgParams {
  msgContent: string
  toId: number
  toType: number
  toNickName: string
}

export interface ChatMethodsType {
  // 发送-聊天-数据的 hooks method model
  emitChat: (msg: SentChatMsg) => void
  // 创建-文本-聊天数据的函数
  createChatMsg: (msg: CreateChatMsgParams) => SentChatMsg
  // // 创建-图片-聊天数据的函数
  // createImageChatMsg: (msg: CreateImageChatMsgParams) => SentChatMsg;
  // // 创建-订金订单-聊天数据的函数
  // createReservationChatMsg: (msg: CreateReservationChatMsgParams) => SentChatMsg;
  // // 创建-视频-聊天数据的函数
  // createVideoChatMsg: (msg: CreateVideoChatMsgParams) => SentChatMsg;
}
export interface ActionMethodsType {
  // 销毁
  destroy: () => void
  // 链接
  connect: () => void
  // 断开链接
  offline: () => void
}

export type MethodsType = ActionMethodsType & ChatMethodsType
