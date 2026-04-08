/*
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/store/modules/home.ts
 * @Date: 2021-09-16 16:29:57
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 09:13:11
 * @Description:
 */
import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import store from '/@/store'

import { StationTemplateTypeEnum } from '/@/enums/stationEnum'
import { VideoType } from '/@/models/video'
import { useFetchAttenStation } from '/@/apiFetchHooks/home'
import { ChoiceType } from '/@/models/home'
const { data: attenData, run: runAtten } = useFetchAttenStation()

const NAME = 'home'

hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class HomePage extends VuexModule {
  private foucsList: VideoType[] = []

  get getFocusList() {
    return this.foucsList
  }

  @Mutation
  commitFoucsList(list: VideoType[]) {
    this.foucsList = list
  }

  @Action
  async initFoucsList() {
    const data = await runAtten()
    this.commitFoucsList(data!)
  }

  private idxVideoId: number = 0

  get getIdxVideoId() {
    return this.idxVideoId
  }

  @Mutation
  commitIdxVideoId(videoId: number) {
    this.idxVideoId = videoId
  }

  private choiceInfo: ChoiceType = {} as ChoiceType

  get getChoiceInfo() {
    return this.choiceInfo
  }

  @Mutation
  commitChoiceInfo(choice: ChoiceType) {
    this.choiceInfo = choice
  }

  private classifyId: number = 0
  get getclassifyId() {
    return this.classifyId
  }

  @Mutation
  commitclassifyId(classifyId: number) {
    this.classifyId = classifyId
  }

  private activeVideo: number = 0

  get getActiveVideo() {
    return this.activeVideo
  }

  @Mutation
  commitAcitveVideo(v: number) {
    this.activeVideo = v
  }
}

export const homePageStore = getModule<HomePage>(HomePage)
