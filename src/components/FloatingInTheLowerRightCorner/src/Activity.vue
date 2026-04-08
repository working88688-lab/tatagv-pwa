<script lang="ts">
  export default {
    name: 'Active',
  }
</script>
<script lang="ts" setup>
  import { computed } from 'vue'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { useInnerJump, useUnknownJump } from '/@/hooks/web/useAdJump'
  import { activityStore } from '/@/store/modules/activity'

  const emits = defineEmits(['close'])

  const activity = computed(() => activityStore.getHomePageActivity)

  function handleJump() {
    if (activity.value?.jumpType === 1 && activity.value?.actUrl) {
      useInnerJump(activity.value.actUrl)
    } else {
      useUnknownJump(activity.value?.actUrl ?? '')
    }
  }
</script>
<template>
  <div class="activity-wrap" v-if="activity && activity.type === 1 && activity.coverPicture">
    <div class="activity-img-wrap">
      <NoCacheImg :src="activity.coverPicture" authHeight @click="handleJump" />
    </div>
  </div>
</template>
<style lang="less" scoped>
  .activity-wrap {
    position: relative;
    width: 100%;
    display: grid;
    grid-template: auto / 1fr;
    justify-items: start;
    row-gap: 10px;
    padding-top: 9px;
  }
  .activity-img-wrap {
    width: calc(100% - 10px);
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
  }

  // .close {
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  //   background: url('/@/assets/home/ic_close.png') no-repeat center center;
  //   background-size: 100% 100%;
  //   width: 20px;
  //   height: 20px;
  // }

  // .close i {
  //   // display: inline-block;
  //   // width: 20px;
  //   // height: 20px;
  //   // font-size: 18px;
  //   // z-index: 1;
  //   // color: rgba(0, 0, 0, 0.6);
  // }
</style>
