/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/settings/projectSetting.ts
 * @Date: 2021-09-04 16:50:29
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-12 15:51:46
 * @Description:
 */
import type { ProjectConfig } from '/#/config'
import { CacheTypeEnum } from '/@/enums/cacheEnum'
import { RouterTransitionEnum, PermissionModeEnum } from '/@/enums/appEnum'

export const prefixCls = 'sr'

// ! You need to clear the browser cache after the change
// ！ 更改后需要清除浏览器缓存
const setting: ProjectConfig = {
  // Permission-related cache is stored in sessionStorage or localStorage
  // 权限相关的缓存存储在 sessionStorage 或 localStorage
  permissionCacheType: CacheTypeEnum.LOCAL,

  // Permission mode
  // 权限模式
  permissionMode: PermissionModeEnum.ROLE,

  // Transition Setting
  transitionSetting: {
    //  Whether to open the page switching animation
    // The disabled state will also disable pageLoadinng
    // 是否开启页面切换动画
    // 禁用状态也会禁用 pageLoadinng
    enable: true,

    // Route basic switching animation
    // 路由基本切换动画
    basicTransition: RouterTransitionEnum.FADE_SIDE,

    // Whether to open page switching loading
    // Only open when enable=true
    // 是否开启页面切换加载
    // 仅在 enable=true 时打开
    openPageLoading: true,

    // Whether to open the top progress bar
    // 是否打开顶部进度条
    openNProgress: false,
  },

  // Use error-handler-plugin
  useErrorHandle: false,

  //  Is it possible to embed iframe pages
  // 是否可以嵌入 iframe 页面
  canEmbedIFramePage: true,

  // Whether to delete unclosed messages and notify when switching the interface
  // 切换界面时是否删除未关闭的消息并通知
  closeMessageOnSwitch: true,

  // Whether to cancel the http request that has been sent but not responded when switching the interface.
  // If it is enabled, I want to overwrite a single interface. Can be set in a separate interface
  // 切换接口时是否取消已发送但未响应的http请求。
  // 如果启用，我想覆盖单个接口。可以在单独的界面中设置
  removeAllHttpPending: false,
}

export default setting
