<!--
 * @Author: yin_shi_1251
 * @FilePath: /tianya_app/src/components/Announcement/src/index.vue
 * @Date: 2021-11-02 11:18:56
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-04-28 19:00:50
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Announcement',
  }
</script>

<script lang="ts" setup>
  import { Overlay } from 'vant'
  import type { Component } from 'vue'
  import { computed, markRaw, onMounted, ref } from 'vue'
  import Activity from './Activity.vue'
  import Ann from './Ann.vue'
  import AnnouncementTextAds from './AnnouncementTextAds.vue'
  import IndexPopIconAds from './IndexPopIconAds.vue'
  import StartPopUpAds from './StartPopUpAds.vue'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { activityStore } from '/@/store/modules/activity'
  import { adStore } from '/@/store/modules/ads'
  import { appStore } from '/@/store/modules/app'

  const announcement = computed(() => appStore.getAnnouncement)

  const startPopUpAds = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.START_POP_UP].weightSortedAds
  )

  const indexPopIconAds = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.INDEX_POP_ICON].weightSortedAds
  )

  const announcementTextAds = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.ANNOUNCEMENT_TEXT].weightSortedAds
  )

  const homePageActivity = computed(() => activityStore.getHomePageActivity)

  const renderComponentIndex = ref(-1)

  const renderComponents = ref<Component[]>([])

  function initRenderComponents() {
    if (announcement.value) {
      renderComponents.value.push(markRaw(Ann))
    }

    if (announcementTextAds.value.length) {
      renderComponents.value.push(markRaw(AnnouncementTextAds))
    }

    if (indexPopIconAds.value.length) {
      renderComponents.value.push(markRaw(IndexPopIconAds))
    }

    if (startPopUpAds.value.length) {
      renderComponents.value.push(markRaw(StartPopUpAds))
    }

    if (
      homePageActivity.value !== undefined &&
      homePageActivity.value.type === 1 &&
      homePageActivity.value.status === 0 &&
      homePageActivity.value.altPicture
    ) {
      renderComponents.value.push(markRaw(Activity))
    }

    renderComponentIndex.value = 0
  }

  function handleComponentCloseEvent() {
    renderComponentIndex.value++
  }

  onMounted(() => {
    setTimeout(initRenderComponents, 1000)
  })
</script>

<template>
  <Overlay
    :lockScroll="false"
    :show="true"
    zIndex="9999"
    v-if="renderComponents.length && renderComponents[renderComponentIndex] !== undefined"
  >
    <component :is="renderComponents[renderComponentIndex]" @close="handleComponentCloseEvent" />
  </Overlay>
</template>

<style lang="less" scoped>
  article {
    position: relative;
    height: 100%;
    z-index: 600;
    margin: 0 auto;
    overflow: hidden;
    border-radius: 12px;
  }
</style>
