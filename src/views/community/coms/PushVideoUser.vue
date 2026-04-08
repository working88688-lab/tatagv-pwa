<script lang="ts">
  import { PushVideoUserType } from '/@/models/video'
  export default {
    name: 'PushVideoUser',
  }
</script>
<script lang="ts" setup>
  import { ref, nextTick, onBeforeUnmount, onMounted, watch, inject, computed } from 'vue'
  import BScroll from 'better-scroll'
  import { Loading, Toast } from 'vant'
  import { getPushVideoUser } from '/@/apiFetchHooks/user'
  import PushUserCell from './PushUserCell.vue'

  const scroll = ref()
  const pushUser = ref(null)
  const positionx = ref(0)
  const more = ref(false)

  const { ...config } = getPushVideoUser()

  function listenerScrool(position: any) {
    if (positionx.value < position.x) return
    positionx.value = position.x
    if (!config.data.value?.data.length && !config.dataList.value.length) {
      config.run()
    } else {
      if (config.loadingMore.value) return
      config.loadMore()
    }
  }

  const registerScroll = async () => {
    await config.run()
    nextTick(() => {
      if (!pushUser.value) return
      setTimeout(() => {
        scroll.value = BScroll('.pushUser', {
          scrollX: true,
          click: true,
          eventPassthrough: 'vertical',
          observeDOM: true,
        })
        scroll.value.on('scrollEnd', listenerScrool)
      }, 100)
    })
  }

  watch(
    () => config.noMore.value,
    (v) => {
      more.value = v
    },
    {
      deep: true,
    }
  )

  onMounted(() => {
    registerScroll()
  })
  onBeforeUnmount(() => scroll.value?.destroy())
</script>

<template>
  <div class="userList" v-show="config.dataList.value.length">
    <div class="title">
      <div class="icon"></div>
      <div class="text">博主新人首发</div>
    </div>
    <div ref="pushUser" class="pushUser">
      <div class="list">
        <PushUserCell class="item" v-for="t in config.dataList.value" :key="t.id" :data="t" />

        <div class="loading_p" v-if="config.loading.value"
          ><Loading color="#000" type="spinner"
        /></div>
        <div class="nomore" v-if="!more && config.dataList.value?.length >= 10">
          <div>左滑</div>
          <div>更多</div>
        </div>
        <div class="nomore" v-if="more && config.dataList.value?.length >= 10">
          <div>到底</div>
          <div>啦！</div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="less">
  .title {
    display: flex;
    align-items: center;
    margin: 20px 0 10px 14px;
    .icon {
      width: 4px;
      height: 17px;
      background: #b940ff;
    }
    .text {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
      margin-left: 6px;
    }
  }
  .pushUser {
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    text-align: left;
    .list {
      display: inline-flex;
      margin-top: 2px;
      padding-left: 14px;
      margin-bottom: 5px;

      .item {
        margin-right: 20px;
      }
      .nomore {
        color: #aaa;
        font-size: 10px;
        display: flex;
        opacity: 0.8;
        flex-direction: column;
        justify-content: center;
        padding: 0px;
      }
      .loading_p {
        width: 35px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 0 10px;
      }
    }
  }
</style>
