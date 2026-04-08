import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import store from '/@/store'
import { HomePageActivityType } from '/@/models/activity'
import { useFetchHomePageActivity } from '/@/apiFetchHooks/activity'

const NAME = 'activity'
hotModuleUnregisterModule(NAME)
@Module({ dynamic: true, namespaced: true, store, name: NAME })
export default class Activity extends VuexModule {
  private homePageActivity: HomePageActivityType = undefined as unknown as HomePageActivityType

  get getHomePageActivity() {
    return this.homePageActivity
  }

  @Mutation
  commitHomePageActivity(activity: HomePageActivityType) {
    this.homePageActivity = activity
  }

  private homePageActivityIsFetched = false

  get getHomePageActivityIsFetched() {
    return this.homePageActivityIsFetched
  }

  @Mutation
  commitHomePageActivityIsFetched(isFetched: boolean) {
    this.homePageActivityIsFetched = isFetched
  }

  @Action
  async initHomePageActivity() {
    console.log('initHomePageActivity')
    const data = await useFetchHomePageActivity()
    if (data) {
      this.commitHomePageActivity(data)
    }
    this.commitHomePageActivityIsFetched(true)
  }
}

export const activityStore = getModule<Activity>(Activity)
