<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_h5_app/src/components/PullRefreshList/src/index.vue
 * @Date: 2021-11-13 11:30:21
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2022-03-09 17:08:07
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PullRefreshList',
  }
</script>

<script lang="ts" setup>
  import { PullRefresh, List } from 'vant'
  import { computed } from 'vue'
  import { LoadMoreResult } from 'vue-request/dist/types/useLoadMore'
  import { Empty, Loading } from '/@/components/System'

  const props = withDefaults(
    defineProps<{
      config: LoadMoreResult<any, any[], any[]>
      offset?: number
      emptyIsFull?: boolean
    }>(),
    { offset: 300, emptyIsFull: true }
  )

  const baseRefreshing = computed({
    set() {},
    get() {
      return props.config.refreshing.value
    },
  })
</script>

<template>
  <PullRefresh v-model="baseRefreshing" @refresh="config.refresh" success-text="刷新成功">
    <List
      :immediate-check="false"
      :finished="config.noMore.value"
      :loading="config.loadingMore.value"
      :offset="offset"
      finished-text="没有更多啦~"
      @load="config.loadMore"
    >
      <slot v-if="config.dataList.value.length" />
      <Loading v-else-if="config.loading.value" />
      <Empty :isFull="emptyIsFull" v-else />
    </List>
  </PullRefresh>
</template>
