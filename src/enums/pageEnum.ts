/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/enums/pageEnum.ts
 * @Date: 2021-09-02 18:35:22
 * @Description:
 */

export enum PageEnum {
  // basic home path
  BASE_HOME = `/`,
  // basic login path
  BASE_LOGIN = `/login`,
  // error page path
  ERROR_PAGE = `/exception`,
}

/** 启动页,广告页~ */
export enum StartPageEnum {
  path = '/startpage',
  jump = '/startpage',
  name = 'StartPage',
}

/** 首页 */
export enum HomePageEnum {
  path = '/',
  jump = '/',
  name = 'Home',
}

/** 精彩一刻 */
export enum WonderfulPageEnum {
  path = '/wonderful',
  jump = '/wonderful',
  name = 'Wonderful',
}

/** 搜索 */
export enum SearchPageEnum {
  path = '/search',
  jump = '/search',
  name = 'Search',
}

/** 搜索结果 */
export enum SearchResultPageEnum {
  path = '/searchresult/:t',
  jump = '/searchresult/',
  name = 'SearchResultPage',
}

/** 搜索热门推荐 */
export enum HotSearchPageEnum {
  path = '/hotsearch',
  jump = '/hotsearch',
  name = 'HotSearch',
}

/** 搜索热门小视频 */
export enum HotSearchSmallVideoPageEnum {
  path = '/hotsmallvideo',
  jump = '/hotsmallvideo',
  name = 'HotSmallVideo',
}

/** 我的 */
export enum MinePageEnum {
  path = '/mine',
  jump = '/mine',
  name = '/Mine',
}

/** 播放页 */
export enum PlayPageEnum {
  path = '/play/:id',
  jump = '/play/',
  name = 'Play',
}

/** 活动外部页面 */
export enum ActivityIframePageEnum {
  path = '/iframe',
  jump = '/iframe',
  name = 'ActivityIframe',
}

/** 错误回退页面, 把这个放在最下面,添加新的,在这个上面添加 */
export enum NotFoundPageEnum {
  path = '/:path(.*)*',
  jump = '/:path(.*)*',
  name = 'ErrorPage',
}

/**
 * @description: VIP 中心
 */
export enum VipCenterPageEnum {
  path = '/vipcenter',
  jump = '/vipcenter',
  name = 'VipCenter',
}

/**
 * @description: 社区
 */
export enum CommunityPageEnum {
  path = '/community',
  jump = '/community',
  name = 'Community',
}

/**
 * @description: 社区详情
 */
export enum DynamicDetailsPageEnum {
  path = '/dynamicDetails/:id',
  jump = '/dynamicDetails/',
  name = 'DynamicDetails',
}

/** 加群开车页面 */
export enum JoinChatPageEnum {
  path = '/joinchat',
  jump = '/joinchat',
  name = 'JoinChat',
}

/** 用户设置页面 */
export enum SettingPageEnum {
  path = '/setting',
  jump = '/setting',
  name = 'Setting',
}

/** 消息中心页面 */
export enum MessageCenterPageEnum {
  path = '/messagecenter',
  jump = '/messagecenter',
  name = 'MessageCenter',
}

/** 订阅页面 */
export enum SubscribePageEnum {
  path = '/subscribe',
  jump = '/subscribe',
  name = 'Subscribe',
}

/** 我的追踪页面 */
export enum MineTrackPageEnum {
  path = '/minetrack',
  jump = '/minetrack',
  name = 'MineTrack',
}

/** 我的关注页面 */
export enum MineFocusPageEnum {
  path = '/minefocus',
  jump = '/minefocus',
  name = 'MineFocus',
}

/** 我的收藏页面 */
export enum MineLikePageEnum {
  path = '/minelike',
  jump = '/minelike',
  name = 'MineLike',
}

/** 我的作品*/
export enum MineworksPageEnum {
  path = '/mineworks',
  jump = '/mineworks',
  name = 'MineWorks',
}

/** 我的收藏页面 */
export enum MineWatchHistoryPageEnum {
  path = '/minewatchhistory',
  jump = '/minewatchhistory',
  name = 'MineWatchHistory',
}

/** 我的购买页面 */
export enum MineBuyPageEnum {
  path = '/minebuy',
  jump = '/minebuy',
  name = 'MineBuy',
}

/** 绑定手机号页面 */
export enum BindMobilePageEnum {
  path = '/bindMobile',
  jump = '/bindMobile',
  name = 'BindMobile',
}

/** 用户钱包页面 */
export enum UserWalletPageEnum {
  path = '/wallet',
  jump = '/wallet',
  name = 'UserWallet',
}

/** 提现*/
export enum WithDrawPageEnum {
  path = '/withDraw',
  jump = '/withDraw',
  name = 'WithDraw',
}

/** 用户钱包明细 */
export enum UserWalletDetailsPageEnum {
  path = '/walletDetails',
  jump = '/walletDetails',
  name = 'WalletDetails',
}

/** 用户收益明细 */
export enum UserWalletIncomePageEnum {
  path = '/walletIncome',
  jump = '/walletIncome',
  name = 'WalletIncome',
}

/** 用户充值记录页面 */
export enum RechargeRecordPageEnum {
  path = '/rechargerecord/',
  jump = '/rechargerecord',
  name = 'RechargeRecord',
}

/** 分享和全名代理页面 */
export enum ShareAndSpreadPageEnum {
  path = '/sharespread',
  jump = '/sharespread',
  name = 'ShareAndSpread',
}

/** 推广数据页面 */
export enum SpreadDataageEnum {
  path = '/spreaddata',
  jump = '/spreaddata',
  name = 'SpreadData',
}

/** 收益明细页面 */
export enum ProfitDetailPageEnum {
  path = '/profitdetail',
  jump = '/profitdetail',
  name = 'ProfitDetail',
}

/** 话题 */
export enum TopicPageEnum {
  path = '/topic',
  jump = '/topic',
  name = 'Topic',
}

/** 话题详情 */
export enum TopicDetailsPageEnum {
  path = '/topicdetails/:id',
  jump = '/topicdetails/',
  name = 'TopicDetails',
}

/** 成就详情 */
export enum AchievementDetailsPageEnum {
  path = '/achievementDetails/:id',
  jump = '/achievementDetails/',
  name = 'AchievementDetails',
}

/** 消息公告 */
export enum AnnMessagePageEnum {
  path = '/annMessage',
  jump = '/annMessage',
  name = 'AnnMessage',
}

/** 联系官方页面 */
export enum ContactOfficialPageEnum {
  path = '/contactOfficial',
  jump = '/contactOfficial',
  name = 'ContactOfficial',
}

/** 消息粉丝 */
export enum FansMessagePageEnum {
  path = '/fansMessage',
  jump = '/fansMessage',
  name = 'FanMessage',
}

/** 消息点赞 */
export enum LikeMessagePageEnum {
  path = '/likeMessage',
  jump = '/likeMessage',
  name = 'LikeMessage',
}

/** 消息评论 */
export enum EvaMessagePageEnum {
  path = '/evaMessage',
  jump = '/evaMessage',
  name = 'EvaMessage',
}

/** 外围详情页面 */
export enum GirlInfoPageEnum {
  path = '/girlInfo/:id',
  jump = '/girlInfo/',
  name = 'GirlInfo',
}

/** 游戏详情页面 */
export enum GameInfoPageEnum {
  path = '/gameInfo/:id',
  jump = '/gameInfo/',
  name = 'GameInfo',
}

/** 工作室、男/女优详情页面 */
export enum StudioInfoPageEnum {
  path = '/studioInfo/:id',
  jump = '/studioInfo/',
  name = 'StudioInfo',
}

/** SVIP模块热门游戏更多列表页面 */
export enum SVIPHotGamesListPageEnum {
  path = '/SVIPHotGamesList',
  jump = '/SVIPHotGamesList',
  name = 'SVIPHotGamesList',
}

/** 热门游戏带搜索功能列表页面 */
export enum HotGamesWithSearchListPageEnum {
  path = '/HotGamesWithSearchList/:title',
  jump = '/HotGamesWithSearchList/',
  name = 'HotGamesWithSearchList',
}

/** SVIP模块热销排行榜完整榜单列表页面 */
export enum SellWellLeaderboardPageEnum {
  path = '/SellWellLeaderboardPageEnum',
  jump = '/SellWellLeaderboardPageEnum',
  name = 'SellWellLeaderboardPageEnum',
}

/**相关作品*/
export enum AboutMorePageEnum {
  path = '/aboutMore/:id',
  jump = '/aboutMore/',
  name = 'AboutMore',
}

/** 标签查询视频 */
export enum VideoTagPageEnum {
  path = '/videoTag/:t',
  jump = '/videoTag/',
  name = 'VideoTag',
}

/**  参演人物作品 */
export enum ActorVideosPageEnum {
  path = '/actorVideos/:t',
  jump = '/actorVideos/',
  name = 'ActorVideos',
}

/** 充值记录*/
export enum RechargeListPageEnum {
  path = '/rechargeList',
  jump = '/rechargeList',
  name = 'RechargeList',
}

/**  小短片播放页 */
export enum ShortVideoPlayPageEnum {
  path = '/shortVideoPlay',
  jump = '/shortVideoPlay',
  name = 'ShortVideoPlay',
}

/** 活动中心页面 */
export enum ActivityCenterPageEnum {
  path = '/activityCenter',
  jump = '/activityCenter',
  name = 'ActivityCenter',
}

/**  我的推广*/
export enum MineSpreadPageEnum {
  path = '/minespread',
  jump = '/minespread',
  name = 'MineSpread',
}

/**  我的推广收益明细*/
export enum MineSpreadProfitDetailPageEnum {
  path = '/minespreadprofitdetail',
  jump = '/minespreadprofitdetail',
  name = 'MineSpreadProfitDetail',
}

/** 关注页面 */
export enum FocusOnPageEnum {
  path = '/focus',
  jump = '/focus',
  name = 'Focus',
}

/** 粉丝页面 */
export enum FansPageEnum {
  path = '/fans',
  jump = '/fans',
  name = 'Fans',
}

/**  收益详情二级页面*/
export enum IncomeDetailPageEnum {
  path = '/incomedetail',
  jump = '/incomedetail',
  name = 'IncomeDetail',
}

/** 写真详情页 */
export enum PortrayDetailPageEnum {
  path = '/portraydetail/:id',
  jump = '/portraydetail/',
  name = 'PortrayDetail',
}
/** 视频发布页面 */
export enum VideoPosterPageEnum {
  path = '/videoPoster',
  jump = '/videoPoster',
  name = 'VideoPoster',
}

/** 作品可编辑的合集详情 */
export enum WorksCollectionDetailPageEnum {
  path = '/workscollectionDetail/:t',
  jump = '/workscollectionDetail/',
  name = 'WorksCollectionDetail',
}

/** 创建合集详情 */
export enum CreateCollectionPageEnum {
  path = '/createcollection',
  jump = '/createcollection',
  name = 'CreateCollection',
}

/** 分享复制具体页面 */
export enum ShareActionPageEnum {
  path = '/shareaction',
  jump = '/shareaction',
  name = 'ShareAction',
}

/** 分享规则技巧页面 */
export enum ShareRulePageEnum {
  path = '/sharerule',
  jump = '/sharerule',
  name = 'ShareRule',
}

/** 排行榜页面 */
export enum ChartsPageEnum {
  path = '/charts/:id',
  jump = '/charts/',
  name = 'Charts',
}

/** 博主申请页面 */
export enum ApplyBloggerPageEnum {
  path = '/applyblogger',
  jump = '/applyblogger',
  name = 'ApplyBlogger',
}

/** 短视频标签页 */
export enum ShortVideoTagPageEnum {
  path = '/shortvideotag/:tag',
  jump = '/shortvideotag/',
  name = 'ShoartVideoTag',
}

/**  账号注册登录 */
export enum LoginPageEnum {
  path = '/login',
  jump = '/login',
  name = 'Login',
}

export enum AdAppsPageEnum {
  path = '/adapps',
  jump = '/adapps',
  name = 'AdApps',
}
