<!--
 * @Author: zi_qi
 * @Date: 2022-08-25 10:39:23
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-01 15:34:12
 * @Description: 
-->
<script lang="ts">
export default {
  name: 'TimeNum',
}
</script>
<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ t: number }>()
const time = computed(() => {
  if (props.t < 10) {
    return '0' + props.t.toString()
  }
  return props.t.toString()
})
</script>
<template>
  <span class="tt">
    <div class="num">{{ time }}</div>
  </span>
</template>
<style lang="less" scoped>
.tt {
  display: inline-flex;

  .num {
    min-width: 20px;
    font-size: 12px;
    color: #ffffff;
    background: rgba(0, 0, 0, 0.6);
    border-radius: 5px;
  }

  .ppp {
    margin-right: 2px;
  }
}
</style>
