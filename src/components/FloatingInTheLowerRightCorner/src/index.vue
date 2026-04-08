<script lang="ts">
  export default {
    name: 'FloatingInTheLowerRightCorner',
  }
</script>
<script setup lang="ts">
  import { computed, reactive } from 'vue'
  import Active from './Activity.vue'
  import AD from './Ad.vue'
  // import AiEntry from './AiEntry.vue'
  import { useRoute } from 'vue-router'
  import { activityStore } from '/@/store/modules/activity'
  const route = useRoute()

  const isHome = computed(() => route.path === '/')
  const activity = computed(() => activityStore.getHomePageActivity)
  // const aiUrl = computed(() => aiStore.getAiUrl)
  const isRenderActivity = computed(() => activity.value && activity.value.coverPicture)
  const renderFlags = reactive({
    ad: true,
    activity: true,
    ai: true,
  })
</script>

<template>
  <article class="floating" v-if="isHome">
    <ul>
      <li v-if="renderFlags.ad">
        <AD />
        <div class="close" @click.stop="renderFlags.ad = false" />
      </li>
      <li v-if="isRenderActivity && renderFlags.activity">
        <Active />
        <div class="close" @click.stop="renderFlags.activity = false" />
      </li>
      <!-- <li v-if="!isRenderActivity && aiUrl && renderFlags.ai">
        <AiEntry />
        <div class="close" @click.stop="renderFlags.ai = false" />
      </li> -->
    </ul>
  </article>
</template>

<style lang="less" scoped>
  .floating {
    position: fixed;
    right: 0px;
    bottom: calc(env(safe-area-inset-bottom) + 110px);
    // width: 0;
    // height: 0;
    // display: flex;
    // flex-direction: row;
    // justify-content: flex-end;
    // overflow: auto;
  }
  ul {
    position: relative;
    width: 93px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
  }

  ul li {
    padding-bottom: 12px;
    position: relative;
    overflow: hidden;
    width: 100%;
  }

  .close {
    position: absolute;
    top: 0;
    right: 0;
    background: url('/@/assets/home/ic_close.png') no-repeat center center;
    background-size: 100% 100%;
    width: 20px;
    height: 20px;
  }
</style>
