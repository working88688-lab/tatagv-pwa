import { AdvertisementInfo } from '/@/models/ads'

/** 广告上报model */
export interface ReportAdvertisementInfo extends AdvertisementInfo {
  page_key: string
  page_name: string
}

export interface ReportPayloadWorker<T> {
  event: string
  payload: T
  ts?: number
}

export interface DataReportingParams {
  // 通用参数
  event: string // 事件类型
  channel?: string
  event_id?: string
  app_id?: string
  uid?: string
  sid?: string
  client_ts?: number
  device?: string
  device_id?: string
  user_agent?: string
  device_brand?: string
  device_model?: string
  e?: any // 事件属性
  // 安装日志
  trace_id?: string
  // 导航路径行为
  navigation_key?: string
  navigation_name?: string
  // 应用页面展示日志
  user_type?: string
  page_key?: string
  page_name?: string
  referrer_page_key?: string
  referrer_page_name?: string
  current_page_key?: string
  current_page_name?: string
  page_load_time?: number
  // 应用页面点击日志
  click_page_x?: number
  click_page_y?: number
  click_x_percent?: number
  click_y_percent?: number
  screen_width?: number
  screen_height?: number
  // APP广告行为
  event_type?: string // 事件类型：click(点击), close(关闭), show(展示)
  advertising_key?: string
  advertising_name?: string
  advertising_id?: string // 广告ID
  // 页面存活日志
  lifecycle_status?: string // 生命周期状态：show(页面展示), hide(页面隐藏), close(页面关闭)
  duration?: number
  // 视频相关日志
  video_id?: string
  video_title?: string
  video_duration?: number
  video_type_id?: string
  video_type_name?: string
  video_tag_key?: string
  video_tag_name?: string
  play_duration?: number
  play_progress?: number
  video_behavior_key?: string
  video_behavior_name?: string
  // 广告展示日志
  ad_slot_key?: string
  ad_slot_name?: string
  ad_id?: string
  creative_id?: string // 素材ID（可选）多个素材ID英文逗号分隔,和广告ID一一对应,没有的填充空字符串, 例如广告ID传递10个,素材ID也需要有10个
  ad_type?: string
  // 关键词
  keyword?: string
  // 其他自定义参数
  [key: string]: any
}
