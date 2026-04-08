<!--
 * @Author: zi_qi
 * @Date: 2022-10-11 17:09:44
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-28 16:27:44
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'RefreshListV',
  }
</script>
<script lang="ts" setup>
  import { ref, nextTick, onBeforeUnmount, onMounted, watch, inject } from 'vue'
  import BScroll from 'better-scroll'
  import { Loading } from 'vant'
  import { useFetchBloggers } from '/@/apiFetchHooks/user'
  import { BloggerType } from '/@/models/video'
  import { Avatar } from '/@/components/Avatar'
  import { StudioInfoPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'
  const props = defineProps<{
    bloggerList: BloggerType[]
  }>()
  const scroll = ref()
  const HScrollRef = ref(null)

  const randomStr = `${Math.random()}`.slice(2)
  const { ...config } = useFetchBloggers()
  const className = ref(`hscrollref${randomStr}`)
  const positionx = ref(0)
  const more = ref(false)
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
  const touchEventHandle = inject('HScrollTouchEventHandle') as (value: boolean) => void
  const router = useRouter()
  const start = () => touchEventHandle(false)
  const end = () => touchEventHandle(true)
  const registerScroll = () => {
    nextTick(() => {
      if (!HScrollRef.value) return
      setTimeout(() => {
        scroll.value = BScroll(`.${className.value}`, {
          scrollX: true,
          click: true,
          eventPassthrough: 'vertical',
          observeDOM: true,
        })
        scroll.value.on('scrollEnd', listenerScrool)
      }, 100)
    })
  }
  function handleJump(userId: number) {
    router.push({
      path: `${StudioInfoPageEnum.jump}${userId}`,
    })
  }

  onMounted(() => {
    registerScroll()
  })
  watch(
    () => config.noMore.value,
    (v) => {
      more.value = v
    },
    {
      deep: true,
    }
  )
  onBeforeUnmount(() => scroll.value?.destroy())
</script>

<template>
  <div ref="HScrollRef" :class="className" @touchstart="start" @touchend="end">
    <div class="list">
      <div
        class="blooger"
        @click="handleJump(blooger.userId)"
        v-for="blooger in props.bloggerList.concat(config.dataList.value)"
      >
        <div class="logo">
          <Avatar :src="blooger.logo" />
        </div>
        <div class="nick">{{ blooger.nickName }}</div>
      </div>
      <div class="loading_p" v-if="config.loading.value"
        ><Loading color="#000" type="spinner"
      /></div>
      <div class="nomore" v-if="!more">
        <div>左</div>
        <div>滑</div>
        <div>加</div>
        <div>载</div>
      </div>
      <div class="nomore" v-if="more">
        <div>到</div>
        <div>底</div>
        <div>啦</div>
        <div>!</div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="less">
  div {
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    .list {
      display: inline-flex;
      margin-top: 2px;
      padding-left: 14px;
      margin-bottom: 5px;
      .blooger {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-right: 10px;
        .logo {
          width: 50px;
          height: 50px;
        }
        .nick {
          width: 50px;
          font-family: PingFangSC;
          font-size: 11px;
          color: #000;
          margin-top: 6px;
          overflow: hidden;
        }
      }
      .nomore {
        color: #000;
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
