/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/socket/createChatMethods.ts
 * @Date: 2022-03-18 20:24:10
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-22 21:51:37
 * @Description:
 */
import { createMsgId, getMsgBaseInfo } from './utils'
import { ChatMsgTypeEnum } from '/@/enums/socketEnum'

import {
  CreateChatMsgParams,
  // CreateImageChatMsgParams,
  // CreateVideoChatMsgParams,
  // CreateReservationChatMsgParams,
} from './model'

/**
 * @description: 创建聊天信息(文本)
 */
export const createChatMsg = ({ msgContent, toId, toType, toNickName }: CreateChatMsgParams) => {
  return {
    ...getMsgBaseInfo(),
    msgId: createMsgId(),
    contentType: ChatMsgTypeEnum.Text,
    msgContent,
    toId,
    toType,
    toNickName,
  }
}
