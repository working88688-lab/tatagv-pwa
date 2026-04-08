/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/socket/utils.ts
 * @Date: 2022-03-18 20:25:46
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-18 20:26:51
 * @Description:
 */
// import { userStore } from '/@/store/modules/user';
import { appStore } from '/@/store/modules/app'

const fromType = 3
const text = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678'
const textLength = text.length

export const getMsgBaseInfo = () => {
  return {
    fromId: appStore.getUserInfoState.userId,
    fromHeadImage: appStore.getUserInfoState.logo,
    fromNickName: appStore.getUserInfoState.nickName,
    fromType,
  }
}

export const createMsgId = (length = 32) => {
  let s = ''
  for (let i = 0; i < length; i++) s += text.charAt(Math.floor(Math.random() * textLength))
  return s
}
