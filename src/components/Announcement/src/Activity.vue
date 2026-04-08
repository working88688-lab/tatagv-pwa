<script lang="ts">
  export default {
    name: 'Activity',
  }
</script>

<script lang="ts" setup>
  import { computed } from 'vue'
  import { activityStore } from '/@/store/modules/activity'
  import { Icon } from 'vant'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { useInnerJump, useUnknownJump } from '/@/hooks/web/useAdJump'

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
  <article class="activity" v-if="activity && activity.type === 1 && activity.altPicture">
    <main class="activity-content">
      <NoCacheImg :src="activity.altPicture" fit="scale-down" @click="handleJump" />
    </main>
    <button @click.stop="emits('close')">
      <Icon name="close" />
    </button>
  </article>
</template>
<style lang="less" scoped>
  .ann {
    position: relative;
    height: 100%;
  }
  main.activity-content {
    width: 80vw;
    margin: 15vh auto 0;
    height: 40vh;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  button {
    position: absolute;
    top: 60vh;
    left: 50%;
    border: none;
    background: none;
    i {
      font-size: 29px;
      font-weight: 400;
      transform: translateX(-50%);
      color: #ffffff;
    }
  }
</style>
