<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: wdz
 * @LastEditTime: 2025-10-29 14:40:50
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'AiTypes',
  }
</script>
<script setup lang="ts">
  import { reactive, ref } from 'vue'
  import ic_changeface from '/@/assets/ai/ic_changeface.png'
  import ic_changeface_in from '/@/assets/ai/ic_changeface_in.png'
  import ic_self_changeface from '/@/assets/ai/ic_self_changeface.png'
  import ic_self_changeface_in from '/@/assets/ai/ic_self_changeface_in.png'
  import ic_takeoff from '/@/assets/ai/ic_takeoff.png'
  import ic_takeoff_in from '/@/assets/ai/ic_takeoff_in.png'
  // import ic_customertakeoff from '/@/assets/ai/ic_customertakeoff.png'
  // import ic_customertakeoff_in from '/@/assets/ai/ic_customertakeoff_in.png'
  import { Sticky } from 'vant'

  const emits = defineEmits<{
    (event: 'setType', type: number): void
  }>()

  const curPostType = ref(1)
  const aiPostType = reactive([
    {
      in: ic_takeoff_in,
      out: ic_takeoff,
      val: 1,
    },
    {
      in: ic_changeface_in,
      out: ic_changeface,
      val: 2,
    },
    // {
    //   in: ic_ai_video_in,
    //   out: ic_ai_video,
    //   val: 3,
    // },
    {
      in: ic_self_changeface_in,
      out: ic_self_changeface,
      val: 4,
    },
    // {
    //   in: ic_customertakeoff_in,
    //   out: ic_customertakeoff,
    //   val: 5,
    // },
  ])

  function setType(type: number) {
    curPostType.value = type
    emits('setType', type)
  }
</script>
<template>
  <Sticky offsetTop="12.5vw">
    <div class="aiGrid">
      <div class="cell" v-for="item in aiPostType" :key="item.val" @click="setType(item.val)">
        <img :src="curPostType == item.val ? item.in : item.out" alt="" />
      </div>
    </div>
  </Sticky>
</template>
<style lang="less" scoped>
  .aiGrid {
    padding: 15px;
    display: grid;
    background: #090219;
    grid-template-columns: repeat(5, 1fr);
    grid-gap: 10px;
    overflow: hidden;
    overflow-x: auto;
    .cell {
      width: 100px;
      height: 73px;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
</style>
