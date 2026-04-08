/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/store/modules/search.ts
 * @Date: 2021-11-09 16:14:28
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-06-28 10:46:18
 * @Description:
 */
import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'
import store from '/@/store'

import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'

import { createSessionStorage } from '/@/utils/cache'
import { unref } from 'vue'

const SS = createSessionStorage()

const SEARCH_HISTORY_LIST = ' SEARCH__HISTORY__LIST__'

const searchHistoryList = SS.get(SEARCH_HISTORY_LIST, []) as string[]

const NAME = 'search'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class Search extends VuexModule {
  private searchHistoryList = searchHistoryList

  get getSearchHistoryList() {
    return this.searchHistoryList
  }

  @Mutation
  commitSearchHistoryList(list: string[]) {
    this.searchHistoryList = list
  }

  @Action
  updateSearchHistoryList(history: string) {
    if (this.getSearchHistoryList.includes(history)) return
    const oldList = unref(this.getSearchHistoryList).slice(0)
    oldList.unshift(history)
    const newHistory = oldList.slice(0, 20)
    this.commitSearchHistoryList(newHistory)
    SS.set(SEARCH_HISTORY_LIST, newHistory)
  }

  @Action
  clearSearchHistory() {
    this.commitSearchHistoryList([])
    SS.remove(SEARCH_HISTORY_LIST)
  }
}

export const searchStore = getModule<Search>(Search)
