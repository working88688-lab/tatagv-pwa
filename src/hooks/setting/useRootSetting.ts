/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/src/hooks/setting/useRootSetting.ts
 * @Date: 2021-09-03 18:22:58
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-07 18:56:55
 * @Description:
 */
import type { ProjectConfig } from '/#/config'

import { computed, unref } from 'vue'

import { configStore } from '/@/store/modules/config'

const getRootSetting = computed((): ProjectConfig => configStore.getProjectConfig)

const getCanEmbedIFramePage = computed(() => unref(getRootSetting).canEmbedIFramePage)

const getUseErrorHandle = computed(() => unref(getRootSetting).useErrorHandle)

function setRootSetting(setting: Partial<ProjectConfig>) {
  configStore.commitProjectConfigState(setting)
}

export function useRootSetting() {
  return {
    setRootSetting,
    getRootSetting,
    getCanEmbedIFramePage,
    getUseErrorHandle,
  }
}
