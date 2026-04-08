<!--
 * @Author: yin_shi_1251
 * @FilePath: /bls/src/views/community/index.vue
 * @Date: 2021-11-04 18:17:30
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-03 15:52:19
 * @Description: 社区
-->
<template>
  <Page :loading="loading" class="pageDom">
    <Search />
    <Banner />
    <PushVideoUser />
    <TypeFeatured :position="2" />
  </Page>
</template>

<script lang="ts">
  import { CommunityPageEnum, SearchPageEnum } from '/@/enums/pageEnum'

  export default {
    name: CommunityPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
  import { Icon, Popup, Toast, Sticky } from 'vant'
  import Page from '/@/layouts/page'
  import Search from '/@/views/home/components/Search.vue'
  import Banner from '/@/views/home/components/Banner.vue'
  import TypeFeatured from '/@/views/home/components/TypeFeatured.vue'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'
  import PushVideoUser from './coms/PushVideoUser.vue'
  const loading = ref(false)
  const router = useRouter()
  const vipStatus = computed(() => appStore.getUserIsVipStatus)

  onMounted(() => {})
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }
  img {
    display: block;
  }
  .pageDom {
    padding-bottom: 100px;
  }
</style>
