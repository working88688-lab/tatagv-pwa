// 页面key/name映射
export const pageMap: Record<string, string> = {
  StartPage: '启动页',
  Home: '首页',
  Forbidden: '禁漫',
  NewAiTabPage: 'AI Tab',
  Wonderful: '首页',

  Search: '搜索',
  SearchResultPage: '搜索结果',
  SearchRankPage: '搜索排行',
  TagInfoPage: '标签详情',
  HotSearch: '热门搜索',
  HotSmallVideo: '热门小视频',

  Mine: '个人中心',
  Play: '播放页',
  ActivityIframe: '活动外部页',

  VipCenter: 'VIP中心',
  Community: '社区',
  DynamicDetails: '动态详情',
  JoinChat: '加群开车',
  Setting: '用户设置',
  MessageCenter: '消息中心',
  Subscribe: '订阅',
  EditInfo: '编辑资料',
  MineTrack: '我的追踪',
  MineFocus: '我的关注',
  MineLike: '我的收藏',
  MineWorks: '我的作品',
  MineWatchHistory: '观看历史',
  MineBuy: '我的购买',
  BindMobile: '绑定手机号',

  UserWallet: '用户钱包',
  WithDraw: '提现',
  WalletDetails: '钱包明细',
  RechargeRecord: '充值记录',

  ShareAndSpread: '分享推广',
  SpreadData: '推广数据',
  ProfitDetail: '收益明细',

  Topic: '话题',
  TopicDetails: '话题详情',

  AnnMessage: '公告',
  ContactOfficial: '联系官方',
  FanMessage: '粉丝消息',
  UrgeUpdate: '催更消息',
  LikeMessage: '点赞消息',
  EvaMessage: '评论消息',

  GirlInfo: '外围详情',
  GameInfo: '游戏详情',
  StudioInfo: '工作室详情',
  AboutMore: '相关作品',
  VideoTag: '标签视频',

  RechargeList: '充值记录列表',
  ActivityCenter: '活动中心',
  ReleasePage: '发布',
  MineSpread: '我的推广',

  Focus: '关注',
  Fans: '粉丝',

  IncomeDetail: '收益详情',
  DynamicIncomeDetail: '动态收益详情',

  ComicsDetail: '漫画详情',
  ComicsPlay: '漫画阅读',
  ComicsStationAboutMores: '漫画更多',
  ComicsClassifyMore: '漫画分类',

  FictionDetail: '小说详情',
  FictionPlay: '小说阅读',
  FictionStationAboutMores: '小说更多',
  FictionClassifyMore: '小说分类',

  Bookshelf: '书架',
  UpAuth: '博主认证',

  FansGroup: '粉丝团',
  TopicCircle: '话题圈',
  TopicDetail: '话题圈详情',
  Chating: '裸聊',

  PortrayPictureMore: '写真更多',
  PortrayPictureDetail: '写真详情',
  PortrayModelDetail: '模特详情',

  GameList: '游戏列表',
  GameCollection: '游戏合集',
  GameDetails: '游戏详情',
  JoinFansPage: '加入粉丝团',

  Login: '登录',
  LeTian: '乐天',
  LeTianGame: '乐天游戏',

  AiPage: 'AI首页',
  AIOrders: 'AI订单记录',
  AIplayer: 'AI视频播放器',

  ClassifyInfo: '分类信息',
  StationMore: '频道更多',
  OtherStation: '滑动加载频道更多',

  /* ===== 搜索 / 榜单 ===== */
  Charts: '排行榜',

  /* ===== 钱包 / 收益 ===== */
  WalletIncome: '收益明细',
  MineSpreadProfitDetail: '我的推广收益明细',

  /* ===== 成就 / 勋章 ===== */
  AchievementDetails: '成就详情',

  /* ===== 游戏 ===== */
  SVIPHotGamesList: 'SVIP 热门游戏',
  HotGamesWithSearchList: '热门游戏列表',
  SellWellLeaderboardPageEnum: '热销排行榜',

  /* ===== 视频 / 作品 ===== */
  ActorVideos: '演员作品',
  ShortVideoPlay: '短视频播放',
  VideoPoster: '视频发布',

  WorksCollectionDetail: '合集详情',
  CreateCollection: '创建合集',

  /* ===== 分享 / 推广 ===== */
  ShareAction: '分享落地页',
  ShareRule: '分享规则',

  /* ===== 博主 / 认证 ===== */
  ApplyBlogger: '博主申请',

  /* ===== 短视频 ===== */
  ShoartVideoTag: '短视频标签', // ⚠️ enum 拼写就是 Shoart

  /* ===== 其它 ===== */
  AdApps: '应用推广页',

  ErrorPage: '错误页面',
}

export const videoBehaviorMap: Record<string, string> = {
  // === 展示类 ===
  view: '展示',
  show: '展示',

  // === 播放控制 ===
  play: '播放',
  pause: '暂停',
  stop: '停止',

  // === 播放结束 ===
  complete: '播放完成',
  ended: '播放结束',

  // === 播放进度 ===
  seek: '跳转（任意seek）',
  forward: '快进',
  rewind: '快退',

  // === 音量 / 静音 ===
  volume_change: '音量变化',
  mute: '静音',
  unmute: '取消静音',

  // === UI 行为 ===
  fullscreen_enter: '进入全屏',
  fullscreen_exit: '退出全屏',

  pip_enter: '画中画进入',
  pip_exit: '画中画退出',

  // === 网络行为 ===
  loading: '加载中',
  buffering: '缓冲中',
  error: '播放错误',

  // === 用户交互 ===
  share: '分享',
  like: '点赞',
  dislike: '踩',
  comment: '评论',
  collect: '收藏',

  // === 播放速率 ===
  rate_change: '播放速度变化',
}
