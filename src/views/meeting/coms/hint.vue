<!--
 * @Author: lichunfeng
 * @Date: 2021-12-09 19:30:09
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 19:32:58
 * @Description: 
-->
<template>
  <div class="hint" :style="{ fontSize: size12 }">
    <img src="/@/assets/community/img_official_remind.png" :style="{ width: size40 }" />
    <p><slot></slot></p>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'Hint',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'

  const size40 = computed(() => useAdaptPx(40))
  const size12 = computed(() => useAdaptPx(12))
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  .hint {
    width: 100%;
    padding: 10px;
    display: flex;
    align-items: center;
    font-family: PingFangSC-Regular;
    font-size: 12px;
    color: #333333;
    letter-spacing: 0;
    background: #fff;
    p {
      text-align: left;
      margin-left: 20px;
    }
  }
</style>
