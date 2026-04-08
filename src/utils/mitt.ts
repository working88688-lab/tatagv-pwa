/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/utils/mitt.ts
 * @Date: 2021-09-06 20:56:51
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-07 15:42:00
 * @Description:
 */
/**
 * Mitt: Tiny functional event emitter / pubsub
 * Mitt: 微小的功能事件发射器/发布订阅
 *
 * @name mitt
 * @param {Array} [all] Optional array of event names to registered handler functions
 * 注册处理程序函数的可选事件名称数组
 * @returns {Function} The function's instance
 * 函数的实例
 */
export default class Mitt {
  private cache: Map<string | Symbol, Array<(...data: any) => void>>
  constructor(all = []) {
    // A Map of event names to registered handler functions.
    // 事件名称到已注册处理程序函数的映射。
    this.cache = new Map(all)
  }

  /**
   * Register an event handler for the given type.
   * 为给定类型注册一个事件处理程序。
   * @param {string} type Type of event to listen for, or `"*"` for all events
   * 要侦听的事件类型，或所有事件的“*”
   * @param {Function} handler Function to call in response to given event
   * 响应给定事件调用的函数
   */
  once(type: string | Symbol, handler: Fn) {
    const decor = (...args: any[]) => {
      handler && handler.apply(this, args)
      this.off(type, decor)
    }
    this.on(type, decor)
    return this
  }

  /**
   * Register an event handler for the given type.
   * 为给定类型注册一个事件处理程序。
   * @param {string|symbol} type Type of event to listen for, or `"*"` for all events
   * 要侦听的事件类型，或所有事件的“*”
   * @param {Function} handler Function to call in response to given event
   * 响应给定事件调用的函数
   */
  on(type: string | Symbol, handler: Fn) {
    const handlers = this.cache?.get(type)
    const added = handlers && handlers.push(handler)
    if (!added) {
      this.cache.set(type, [handler])
    }
  }

  /**
   * Remove an event handler for the given type.
   * 删除给定类型的事件处理程序。
   * @param {string|symbol} type Type of event to unregister `handler` from, or `"*"`
   * 取消注册`handler`的事件类型，或`"*"`
   * @param {Function} handler Handler function to remove
   * 要删除的处理程序函数
   */
  off(type: string | Symbol, handler: Fn) {
    const handlers = this.cache.get(type)
    if (handlers) {
      handlers.splice(handlers.indexOf(handler) >>> 0, 1)
    }
  }

  /**
   * Invoke all handlers for the given type.
   * If present, `"*"` handlers are invoked after type-matched handlers.
   * 调用给定类型的所有处理程序。
   * 如果存在，`"*"` 处理程序在类型匹配的处理程序之后被调用。
   *
   * Note: Manually firing "*" handlers is not supported.
   * 注意：不支持手动触发“*”处理程序。
   * @param {string|symbol} type The event type to invoke
   * @param {*} [evt] Any value (object is recommended and powerful), passed to each handler
   */
  emit(type: string | Symbol, evt?: any) {
    for (const handler of (this.cache.get(type) || []).slice()) handler(evt)
    for (const handler of (this.cache.get('*') || []).slice()) handler(type, evt)
  }

  /**
   * Remove all event handlers.
   *
   * Note: This will also remove event handlers passed via `mitt(all: EventHandlerMap)`.
   */
  clear() {
    this.cache.clear()
  }
}
