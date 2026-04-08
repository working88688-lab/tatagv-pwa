/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/http/axios/checkStatus.ts
 * @Date: 2021-03-20 11:47:06
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-28 21:45:15
 * @Description:
 */
import { Toast } from 'vant'
import { appStore } from '/@/store/modules/app'

const error = Toast.fail

const handle500 = (msg: string) => {
  error(`${msg}`)
}

export function checkStatus(status: number, msg: string): void {
  console.error(status, msg)
  switch (status) {
    case 301:
      error('登录状态过期,请重新登录~')
      appStore.resumeAllState()
      break
    case 302:
      error('登录状态过期,请重新登录~')
      appStore.resumeAllState()
      break
    case 400:
      error(`${msg}`)
      break
    // 401: Not logged in
    // Jump to the login page if not logged in, and carry the path of the current page
    // Return to the current page after successful login. This step needs to be operated on the login page.
    case 401:
      error('用户没有权限（令牌、用户名、密码错误）!')
      appStore.resumeAllState()
      break
    case 403:
      error('用户得到授权，但是访问是被禁止的。!')
      break
    // 404请求不存在
    case 404:
      error('网络请求错误,未找到该资源!')
      break
    case 405:
      error('网络请求错误,请求方法未允许!')
      break
    case 408:
      error('网络请求超时!')
      break
    case 500:
      error('服务器错误,请联系管理员!')
      handle500(msg)
      break
    case 501:
      error('网络未实现!')
      break
    case 502:
      error('网络错误!')
      break
    case 503:
      error('服务不可用，服务器暂时过载或维护!')
      break
    case 504:
      error('网络超时!')
      break
    case 505:
      error('http版本不支持该请求!')
      break
    default:
  }
}
// /**
//  * 执行成功
//  */
//  OPERATE_SUCCESS(200, "执行成功"),

//  /**
//   * refresh token错误
//   */
//  TOKEN_REFRESH(301, "刷新token"),

//  /**
//   * relogin token错误
//   */
//  TOKEN_RELOGIN(302, "重新登录"),

//  /**
//   * 参数错误
//   */
//  PARA_ERROR(400, "参数错误"),

//  SYSTEM_ERROR(500, "网络超时"),

//  /**
//   * token解析错误
//   */
//  TOKEN_ERROR(1001, "token解析错误"),

//  USER_FREEZE(1002, "用户封禁"),

//  USER_NOTFIND(1003, "用户不存在"),

//  USER_PWDERROR(1004, "用户密码不正确"),

//  USER_HASD(1005, "用户已存在"),

//  CAPTCHA_ERROR(1006, "验证码错误"),

//  QRCODE_ERROR(1007, "获取二维码失败"),

//  ROLE_HASD(1008, "角色已存在"),

//  NOW_USER_MOBILE(1009, "当前正在使用此电话号码"),

//  DB_ERROR(1010, "数据库异常"),

//  RECODE_USED(1012, "兑换码已被使用"),

//  RECHARGE_ERROR(1013, "充值异常"),

//  VIP_ERROR(1014, "购买vip失败"),

//  BALANCE_ERROR(1015, "账户余额不足"),

//  SIGN_ERROR(1016, "签名错误"),

//  NOTITY_ERROR(1017, "回调异常"),

//  VIDEO_NOTFIND(1018, "视频未找到"),

//  GOLD_NOT_ENOUGH(1019, "钻石不足，请购买钻石"),

//  WITHDRAW_OVER_RANGE(1020, "提现超出范围"),

//  BILL_NOTFOUND(1021, "未找到订单"),

//  GOLD_CARD_NOTFOUND(1022, "钻石卡不存在"),

//  RECODE_NOTFIND(1023, "无此兑换码"),

//  RECODE_LAPSE(1024, "兑换码已失效"),

//  CDN__NOTFIND(1025, "cdn不存在"),

//  VIDEO_ID_REPEAT(1026, "重复上传"),

//  USER__FORBIDDEN_WORD(1027, "用户禁言"),

//  VIDEO_FAIL(1028, "上传失败"),

//  USER_NO_VIP(1029, "非VIP"),

//  VIDEO_NOW_UP(1030, "正在上传"),

//  WITHDRAW_KOL_FORBID(1031, "账号类型被禁止此操作"),

//  USER_NOT_PERMISSIONS(1032, "权限不足"),

//  RECEIVE_WELFARE_COMPLETE(1033, "领取完毕"),

//  RECEIVE_WELFARE_REPEAT(1034, "重复领取"),

//  CL_TICKET_NOT_ENOUGH(1035, "草榴券不足"),

//  DEDUCT_OVER_ERROR(1036, "抵扣金额超限"),

//  SCOPE_OVER_ERROR(1037, "设置范围错误"),

//  USER_SCORE_EXISTED(1038, "当前视频您已评过分"),

//  SERVER_ERROR(1039, "业务异常"),

//  RECORD_EXISTED(1040, "记录已存在"),

//  RECORD_NOT_EXISTED(1041, "记录不存在"),

//  NOT_ATTENTION_SELF(1042, "不能关注自己"),

//  NOT_BIND_MOBILE(1043, "没有绑定手机号"),

//  NOT_DATA(1044, "没有数据"),

//  ILLEGAL_OPERATION(1045, "非法操作"),

//  REWARD_GOLD_TOO_LITTLE(1046, "打赏金额不足"),

//  WEB_ABNORMAL_LOGIN(1047, "异常登录"),
//  ASK_FAST(1048, "请求频率过快"),

//  //===============================视频相关 11**
//  VIDEO_RECOMMENT_POOL_OVER_RANGE(1100, "视频推荐池已满"),

//  BAR_DYNAMIC_NOT_EXIST(1900, "动态不存在"),

//  VIDEO_STATION_ERROR(1101, "获取频道异常"),

//  NOT_SPECIAL_TICKETS_OR_LEAVE(1200, "需要购买门票或达到相应等级"),

//  BUY_SPECIAL_TICKETS_ERROR(1201, "购买门票失败"),

//  //===============================活动相关 15**
//  FICTION_NOT_FIND(1500, "小说不存在"),

//  //===============================活动相关 18**
//  ACTIVITY_NOT_EXIST(1800, "活动不存在或已结束"),

//  ACTIVITY_TICKET_NOT_EXIST(1801, "门票不存在"),

//  ACTIVITY_TICKET_USED_OR_EXPIRED(1802, "门票已使用或已过期"),

//  ACTIVITY_LOTTERY_NOT_COUNT(1803, "没有抽奖次数"),

//  ACTIVITY_LOTTERY_ALREADY_OPEN(1804, "已经开启过"),

//  ACTIVITY_NOT_END(1805, "活动未结束"),

//  ACTIVITY_LOTTERY_BOX_NOT_OPEN(1806, "宝箱还未开启"),
//  ACTIVITY_TICKET_NUM_INSUFFICIENT(1807, "数量不足"),

//  ACTIVITY_CARD_NUM_OVERFLOW(1808, "数量超限"),

//  ACTIVITY_OPERATE_FAIL(1809, "操作失败")
