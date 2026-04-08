<!--
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/layouts/content/Content.vue
 * @Date: 2021-09-23 22:03:29
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-11-04 12:05:33
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Content',
  }
</script>

<script lang="ts" setup>
  import { Skeleton } from 'vant'
  const props = defineProps<{
    loading: boolean
  }>()
</script>

<template>
  <Skeleton title avatar :row="5" :loading="props.loading" v-if="loading"> </Skeleton>
  <slot v-else />
</template>
