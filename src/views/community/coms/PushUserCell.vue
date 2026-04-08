<!--
 * @Author: lichunfeng
 * @Date: 2023-03-02 19:55:29
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-04-25 20:56:34
 * @Description: 
-->
<script lang="ts">
  import { StudioInfoPageEnum } from '/@/enums/pageEnum'
  import { PushVideoUserType } from '/@/models/video'
  import { useRouter } from 'vue-router'
  export default {
    name: 'PushUserCell',
  }
</script>
<script lang="ts" setup>
  import { ref, nextTick, onBeforeUnmount, onMounted, watch, inject, computed } from 'vue'
  import { Avatar } from '/@/components/Avatar'
  import { beforeTime } from '/@/utils/time'

  const props = defineProps<{
    data: PushVideoUserType
  }>()
  const router = useRouter()

  const jump = () => {
    router.push(`${StudioInfoPageEnum.jump}${props.data.userId}`)
  }
</script>

<template>
  <div class="cell" @click="jump">
    <div class="logo">
      <Avatar :src="data.logo" />
    </div>
    <div class="info">
      <div class="name">{{ data.nickName }}</div>
      <div class="time">{{ beforeTime(data.updatedAt) }}</div>
    </div>
  </div>
</template>
<style scoped lang="less">
  .cell {
    display: flex;
    align-items: center;
    .logo {
      width: 40px;
      height: 40px;
      border-radius: 20px;
      overflow: hidden;
      margin-right: 6px;
    }
    .info {
      .name {
        font-family: PingFangSC-Medium;
        font-size: 12px;
        color: #ffffff;
        letter-spacing: 0;
        max-width: 85px;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
      .time {
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #808080;
        letter-spacing: 0.6px;
      }
    }
  }
</style>
