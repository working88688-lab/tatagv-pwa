<!--
 * @Author: zi_qi
 * @Date: 2022-06-20 15:40:11
 * @LastEditors: zi_qi
 * @LastEditTime: 2022-07-21 11:02:48
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ZoneChange',
  }
</script>
<script setup lang="ts">
  import { Popover } from 'vant'
  import { reactive, ref } from 'vue'
  import om from '/@/assets/home/change_om.png'
  import yz from '/@/assets/home/change_yz.png'
  import rr from '/@/assets/home/change_rr.png'
  const emits = defineEmits<{
    (event: 'handlezoneType', zoneType: number): void
  }>()
  const show = ref(false)
  const nowZone = reactive({ text: '亚洲专区', zoneType: 2 })
  const actions = [
    { text: '欧美专区', zoneType: 1, icon: om },
    { text: '亚洲专区', zoneType: 2, icon: yz },
    { text: '人人影院', zoneType: 3, icon: rr },
  ]
  function onSelect(action: { text: string; zoneType: number; icon: string }) {
    if (nowZone.zoneType === action.zoneType) return
    nowZone.text = action.text
    nowZone.zoneType = action.zoneType
    emits('handlezoneType', action.zoneType)
  }
</script>
<template>
  <div class="change">
    <Popover v-model:show="show" :actions="actions" placement="bottom-end" @select="onSelect">
      <template #reference>
        <div class="change_me">
          <div class="icon">
            <img src="/@/assets/home/chnage_qh.png" alt="" />
          </div>
          <div class="title">{{ nowZone.text }}</div>
        </div>
      </template>
    </Popover>
  </div>
</template>
<style lang="less">
  .van-popover--light {
    .van-popover__arrow {
      color: #1f1f1f !important;
    }
    .van-popover__content {
      background: #1f1f1f !important;
      border-radius: 4px 2px 1px 2px 4px 4px 4px !important;
      font-family: PingFangSC-Regular;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
    }
  }
</style>
<style lang="less" scoped>
  .change {
    width: 80px;
    height: 23px;
    border: 1px solid #ffffff;
    border-radius: 11.5px;
    .change_me {
      display: flex;
      align-items: center;
      height: 23px;
      .icon {
        width: 12px;
        height: 16px;
        margin-right: 4px;
        img {
          width: 100%;
        }
      }
      .title {
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
  }
</style>
