/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/store/modules/config.ts
 * @Date: 2021-10-07 18:48:05
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-07 20:02:21
 * @Description:
 */
import type { ProjectConfig } from '/#/config'
import { VuexModule, getModule, Module, Mutation } from 'vuex-module-decorators'
import store from '/@/store'
import { PROJ_CFG_KEY } from '/@/enums/cacheEnum'

import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import { Persistent } from '/@/utils/cache/persistent'
import { deepMerge } from '/@/utils'

const NAME = 'config'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class Config extends VuexModule {
  /** 项目配置 */
  private projectConfigState: ProjectConfig | null = Persistent.getLocal(PROJ_CFG_KEY)

  /** 获取项目配置 */
  get getProjectConfig(): ProjectConfig {
    return this.projectConfigState || ({} as ProjectConfig)
  }

  /** 修改更新配置 */
  @Mutation
  commitProjectConfigState(proCfg: DeepPartial<ProjectConfig>): void {
    this.projectConfigState = deepMerge(this.projectConfigState || {}, proCfg)
    Persistent.setLocal(PROJ_CFG_KEY, this.projectConfigState)
  }
}

export const configStore = getModule<Config>(Config)
