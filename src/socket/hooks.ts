/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/socket/hooks.ts
 * @Date: 2022-03-18 18:49:14
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-31 18:35:37
 * @Description:
 */
// @ts-nocheck

import { appStore } from '/@/store/modules/app'
import { chatStore } from '/@/store/modules/chat'
import { SentChatMsg, ChatMsgTypeEnum } from '/@/models/chat'

import { isDevMode } from '/@/utils/env'
import { socketEventEnum } from '/@/enums/socketEnum'
import { MethodsType } from './model'
import * as chatCreateMethods from './createChatMethods'

export function useSocket(socket: any): [any, MethodsType] {
  // base
  const emitChat = (msg: SentChatMsg) => {
    const { msgContent, contentType, ...rest } = msg
    socket.emit(
      socketEventEnum.CHAT,
      {
        chatMsg: {
          msgContent:
            contentType === ChatMsgTypeEnum.Text ? msgContent : JSON.stringify(msgContent),
          contentType,
          ...rest,
        },
      },
      (r) => {
        chatStore.chatSentOkReport({ msgId: msg.msgId })
        if (chatStore.getChatBaseConfig.freeChatNum > 0) {
          chatStore.updateFreeChatNum()
        } else {
          appStore.updateUserAssetsInfo(chatStore.getChatBaseConfig.chatGold)
        }
        chatStore.updateChatBySent(msg)
      }
    )
  }

  const connect = () => {
    socket.io.opts.query = {
      ...socket.io.opts.query,
      userId: appStore.getUserInfoState.userId,
    }
    socket.connect()
  }

  const offline = () => socket.disconnect()

  const destroy = () => socket.destroy()

  return [
    socket,
    {
      offline,
      connect,
      destroy,
      emitChat,
      ...chatCreateMethods,
    },
  ]
}
