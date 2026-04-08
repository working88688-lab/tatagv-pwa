0
/*
 * @Author: lichunfeng duuuuufu@gmail.com
 * @FilePath: /nantong/src/store/modules/ai.ts
 * @Date: 2025-07-16 18:00:23
 * @LastEditors: wdz
 * @LastEditTime: 2025-08-06 19:46:38
 * @Description:
 */
import { computed } from 'vue'
import { Action, getModule, Module, Mutation, VuexModule } from 'vuex-module-decorators'
import { appStore } from './app'
import store from '/@/store'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import { defHttp } from '/@/utils/http/axios'

/**
 * @description: 获取ai入口配置
 */
function getJumpLink() {
  return defHttp.get({
    url: `/aiboxNew/getJumpLink`,
  })
}

const NAME = 'ai'
const token = computed(() => appStore.getTokenState)
const theme = 'dark' // 'light' / 'dark'
const app = 'nt'

hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class Ai extends VuexModule {
  private aiUrl: string = ''
  get getAiUrl() {
    return `${this.aiUrl}?token=${token.value}&theme=${theme}&app=${app}`
  }
  @Mutation
  commitAiUrl(aiUrl: string) {
    this.aiUrl = aiUrl
  }

  @Action
  async initAiUrl() {
    const result = await getJumpLink()
    console.log(321321, result)
    const url = result.data
    this.commitAiUrl(url)
  }
}

export const aiStore = getModule<Ai>(Ai)
