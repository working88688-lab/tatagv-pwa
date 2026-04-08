/*
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/router/types.ts
 * @Date: 2021-09-02 15:44:25
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-08 12:40:47
 * @Description:
 */
import type { RouteRecordRaw } from 'vue-router'
import { RoleEnum } from '/@/enums/roleEnum'

import { defineComponent } from 'vue'

export type Component<T extends any = any> =
  | ReturnType<typeof defineComponent>
  | (() => Promise<typeof import('*.vue')>)
  | (() => Promise<T>)

export interface RouteMeta {
  /** title */
  title?: string
  /** 是否忽略权限 */
  ignoreAuth?: boolean
  /** 角色信息 */
  roles?: RoleEnum[]
  /** 是否缓存 */
  keepAlive?: boolean
  /** 当前页面过渡效果(css 过渡类名) */
  transitionName?: string
}

// @ts-ignore
export interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta'> {
  name: string
  meta?: RouteMeta
  component?: Component | string
  components?: Component
  children?: AppRouteRecordRaw[]
  props?: Recordable
  fullPath?: string
}

export type AppRouteModule = AppRouteRecordRaw
