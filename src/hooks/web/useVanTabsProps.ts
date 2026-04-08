/*
 * @Author: yin_shi_1251
 * @FilePath: /occident_app/src/hooks/web/useVanTabsProps.ts
 * @Date: 2022-01-27 12:06:57
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-06-30 10:50:30
 * @Description:
 */
import { computed, reactive, ref, provide, readonly } from 'vue'

export const useVanTabsProps = (initActiveTab: number = 0) => {
  const activeTab_ = ref(initActiveTab)

  const activedTabs = reactive([activeTab_.value])

  const changeActiveTab_ = (tab: number) => {
    activeTab_.value = tab
    if (activedTabs.includes(tab)) return
    activedTabs.push(tab)
  }

  const modelActive = computed({
    get: () => activeTab_.value,
    set: changeActiveTab_,
  })

  const checkIsRender = (idx: number) => activedTabs.includes(idx)

  const swipeable = ref(true)

  const changeSwipeable = (value: boolean) => {
    swipeable.value = value
  }

  const beforeChange = () => swipeable.value

  provide('HScrollTouchEventHandle', readonly(changeSwipeable))

  return {
    modelActive,
    checkIsRender,
    swipeable,
    changeSwipeable,
    beforeChange,
  }
}
