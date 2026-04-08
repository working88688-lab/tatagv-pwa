<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: lichunfeng
 * @LastEditTime: 2024-01-15 09:41:03
 * @Description: 
-->
<script lang="ts">
  import { useRouter } from 'vue-router'
  import { AIOrdersPageEnum } from '/@/enums/aiPageEnum'
  export default {
    name: 'JumpOrder',
  }
</script>
<script setup lang="ts">
  const props = defineProps<{
    video?: boolean
  }>()

  const router = useRouter()

  function jumpOrder() {
    router.push(AIOrdersPageEnum.jump)
  }
</script>
<template>
  <button class="jumpOrder" @click="jumpOrder">
    查看已经生成的{{ video ? '视频' : '图片' }}
  </button>
</template>
<style lang="less" scoped>
  .jumpOrder {
    width: 345px;
    height: 37px;
    border-radius: 5px;
    border: solid 1px #7c40ff;
    font-family: PingFangSC;
    font-size: 15px;
    color: #7c40ff;
    margin-top: 10px;
    background: none;
  }
</style>
