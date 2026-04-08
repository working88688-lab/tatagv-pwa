<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/layouts/page/Page.vue
 * @Date: 2021-09-23 21:50:15 
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-16 20:11:48
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Page',
  }
</script>

<script lang="ts" setup>
  import { Loading } from '/@/components/System'
  import { NavBar } from 'vant'
  import type { NavBarProps } from 'vant'
  import { useRouter } from 'vue-router'
  import { computed } from 'vue'

  const props = withDefaults(
    defineProps<{
      loading?: boolean
      error?: number
      navBar?: Partial<
        NavBarProps & { clickLeft: () => void; clickRight: () => void; click: () => void }
      >
    }>(),
    {
      loading: true,
    }
  )

  const router = useRouter()

  const _navBar = computed(() => {
    if (!props.navBar) return
    return {
      ...{
        leftText: '',
        leftArrow: true,
        fixed: true,
        safeAreaInsetTop: true,
        border: false,
      },
      ...props.navBar,
    }
  })

  const defClick = () => {}
  const _clickLeft = () => {
    const a = _navBar?.value?.clickLeft ?? router.back
    a()
  }
  const _clickRight = () => {
    const a = _navBar?.value?.clickRight ?? router.back
    a()
  }
</script>

<template>
  <article class="page" :mt="!!navBar">
    <NavBar
      v-if="_navBar"
      v-bind="_navBar"
      class="page-def-nav"
      @clickLeft="_clickLeft"
      @clickRight="_clickRight"
      @click="_navBar?.click ?? defClick"
    />
    <Loading v-if="loading" />
    <slot v-else />
  </article>
</template>

<style lang="less" scoped>
  .page {
    position: relative;
    // min-height: 100vh;
    min-height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    background-color: #14151d;
  }

  .page[mt='true'] {
    min-height: calc(100vh - var(--van-nav-bar-height));
    padding-top: var(--van-nav-bar-height);
  }

  @supports (bottom: env(safe-area-inset-bottom)) {
    .page[mt='true'] {
      min-height: calc(
        100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - var(--van-nav-bar-height)
      );
    }
  }
</style>

<style lang="less">
  #app {
    .page-def-nav {
      box-shadow: 0 1px 0 0 #eeeeee;

      .van-nav-bar__title {
        color: #333333;
        font-size: 18px;
      }

      .van-nav-bar__text {
        color: #333333;
      }

      &.van-hairline--bottom::after {
        border-bottom-color: #eeeeee;
      }

      .van-icon {
        color: #000000;
      }
    }
  }
</style>
