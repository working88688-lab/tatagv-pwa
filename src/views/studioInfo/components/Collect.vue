<script lang="ts">
  export default {
    name: 'Collect',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'

  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { useRoute } from 'vue-router'
  import { computed } from '@vue/reactivity'
  import { useFetchChoiceList } from '/@/apiFetchHooks/home'
  import { CollectionCell } from '/@/components/CollectionCell'
  const route = useRoute()
  const props = defineProps<{
    userId: number
  }>()
  const { fetchParams, ...config } = useFetchChoiceList({
    userId: props.userId,
  })

  onMounted(() => {
    config.run()
  })
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div class="coll" v-for="coll in config.dataList.value"> <CollectionCell :item="coll" /></div>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 20px auto 0;
  }
</style>
