/*
 * @Author: zi_qi
 * @Date: 2021-12-09 19:51:20
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2022-03-17 10:56:38
 * @Description:
 */
import { defHttp } from '/@/utils/http/axios'
import { useLoadMore } from 'vue-request'
import { reactive } from 'vue-demi'
enum Api {
  fetchmessagedata = '/information/user/notice',
}

export interface MessageDataItem {
  ///用户Id
  producerUserId: number
  content: string
  createdAt: string
  //// 4-评论通知; 5-粉丝通知; 6-点赞通知; 8-打赏通知
  informationType: number
  ////打赏钻石
  gold: number
  /// 消息动作描述:例如：回复了
  msgActionDesc: string
  /// 头像
  producerLogo: string
  /// 姓名
  producerName: string
  ///消息 下面的展示内容
  quoteMsg: QuoteMsg
}

export interface QuoteMsg {
  ////主体内容
  quoteSubContent: string
  ///引用主体Id:根据消息类型决定,如果是视频，就是视频Id,是动态就是动态Id
  quoteSubId: number
  /// 消息封面
  quoteSubImg: string
  ///主体封面类型:0-普通,1-图片,2-视频
  quoteSubImgType: number
  ///跳转类型 (1-动态; 2-视频; 3-求片动态)
  quoteSubLinkType: number
  ////引用主体Type (1-我的视频; 2-我的动态 5-我的评论)
  quoteSubType: number
}

const manual = true
/**
 * @description: 获取用户粉丝
 * @type: 息类型 4-评论 5-粉丝 6-点赞 8 打赏
 */
export const messageDataReq = (type: number) => {
  const fetchParams = reactive({
    page: 1,
    pageSize: 50,
    informationType: type,
  })
  const fetch = (returnData?: {
    data: {
      domain: string
      data: MessageDataItem[]
      total: number
    }
    dataList: MessageDataItem[]
  }) => {
    if (returnData?.dataList?.length) {
      fetchParams.page += 1
    } else {
      fetchParams.page = 1
    }
    return defHttp.get<{
      domain: string
      data: MessageDataItem[]
      total: number
    }>({
      url: Api.fetchmessagedata,
      params: fetchParams,
    })
  }
  return {
    fetchParams,
    ...useLoadMore(fetch, {
      manual,
      listKey: 'data',
      isNoMore: (v) => (v ? v.data.length < fetchParams.pageSize : false),
    }),
  }
}
