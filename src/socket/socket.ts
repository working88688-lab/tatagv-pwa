/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/socket/socket.ts
 * @Date: 2022-03-18 18:56:45
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-22 21:50:25
 * @Description:
 */
// @ts-nocheck
import io from 'socket.io-client'
import { socketEventEnum, SocketStatusEnum } from '/@/enums/socketEnum'
import SparkMD5 from 'spark-md5'
import { ChatMsg } from '/@/models/chat'
import { chatStore } from '/@/store/modules/chat'
import { appStore } from '/@/store/modules/app'

const processingMessage = (msg: ChatMsg) => {
  chatStore.onChat(msg)
}

const getQuery = () => {
  const t = Date.now()

  return {
    userId: appStore.getUserInfoState.userId,
    terminate: 'ios',
    s: SparkMD5.hash(`${t}`),
    t,
  }
}

export const createSocket = (URL: string) => {
  const socket = io(URL, {
    path: '/app',
    transports: ['websocket'],
    reconnection: true,
    autoConnect: false,
    query: getQuery(),
  })

  // 监听链接事件
  socket.on(socketEventEnum.CONNECT, () => {
    console.log('socket connected')
    chatStore.commitSocketStatus(SocketStatusEnum.Online)
  })

  // 监听 链接异常
  socket.on(socketEventEnum.CONNECT_ERROR, (e) => {
    console.log('connect_error', e)
    chatStore.commitSocketStatus(SocketStatusEnum.Offline)
  })

  // 监听 聊天
  socket.on(socketEventEnum.CHAT, ({ chatMsg }: { chatMsg: ChatMsg }, cb) => {
    processingMessage(chatMsg)
    cb()
  })

  // 监听 离线时的用户消息
  socket.on(socketEventEnum.OFFLINE, (offlineMsgs: { chatMsg: ChatMsg }[], cb) => {
    console.log(`OFFLINE: `, offlineMsgs)
    cb()
    offlineMsgs.map(({ chatMsg }) => chatMsg).forEach(processingMessage)
  })

  // 监听掉线
  socket.on(socketEventEnum.DISCONNECT, (reason) => {
    chatStore.commitSocketStatus(SocketStatusEnum.Offline)
  })
  // 链接超时
  socket.on('connect_timeout', () => {
    console.log('connect_timeout, 超时了')
  })

  /** 触发尝试重新连接 */
  socket.on('reconnect_attempt', () => {
    socket.io.opts.query = {
      ...socket.io.opts.query,
      userId: appStore.getUserInfoState.userId,
    }
  })

  return socket
}
