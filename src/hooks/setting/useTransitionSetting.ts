/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/setting/useTransitionSetting.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-07 18:57:19
 * @Description:
 */
import type { TransitionSetting } from '/#/config'

import { computed, unref } from 'vue'

import { configStore } from '/@/store/modules/config'

const getTransitionSetting = computed(() => configStore.getProjectConfig.transitionSetting)

const getEnableTransition = computed(() => unref(getTransitionSetting)?.enable)

const getOpenNProgress = computed(() => unref(getTransitionSetting)?.openNProgress)

const getOpenPageLoading = computed((): boolean => {
  return !!unref(getTransitionSetting)?.openPageLoading
})

const getBasicTransition = computed(() => unref(getTransitionSetting)?.basicTransition)

function setTransitionSetting(transitionSetting: Partial<TransitionSetting>) {
  configStore.commitProjectConfigState({ transitionSetting })
}

export function useTransitionSetting() {
  return {
    setTransitionSetting,

    getTransitionSetting,
    getEnableTransition,
    getOpenNProgress,
    getOpenPageLoading,
    getBasicTransition,
  }
}
