<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:06:55
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 20:54:12
 * @Description: 
-->
<template>
  <div class="lfMsg">
    <div class="title" :style="{ fontSize: size16 }">TA的资料</div>
    <div class="msgBox" :style="{ width: size380, fontSize: size13 }">
      <div class="line">
        <div class="lable">服务时间：</div>
        <div class="value">{{ userData.serviceTime }}</div>
      </div>
      <div class="line">
        <div class="lable">消费情况：</div>
        <div class="value">{{ userData.price }}/分钟</div>
      </div>
      <div class="line">
        <div class="lable">服务项目：</div>
        <div class="value">
          <span v-for="(item, i) in userData.serviceTags" :key="i"
            >{{ item }}{{ i < userData.serviceTags.length - 1 ? ',' : '' }}</span
          >
        </div>
      </div>
      <!-- <div class="line">
        <div class="lable">服务详情：</div>
        <div class="value">{{ userData.info }}</div>
      </div> -->
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'LfMsg',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Icon, Popup, Toast } from 'vant'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'

  const props = defineProps<{
    userData: { [propName: string]: any }
  }>()

  const size380 = computed(() => useAdaptPx(380))
  const size80 = computed(() => useAdaptPx(80))
  const size16 = computed(() => useAdaptPx(16))
  const size13 = computed(() => useAdaptPx(13))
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
  button {
    background: none;
    border: none;
  }
  .lfMsg {
    display: flex;
    flex-direction: column;
    margin-top: 10px;

    .title {
      width: 100%;
      text-align: left;
      font-family: PingFangSC-Semibold;
      font-size: 16px;
      color: #333333;
      letter-spacing: 0;
      margin-bottom: 10px;
    }
    .msgBox {
      padding: 10px;
      background: #fff;
      border-radius: 8px;
      font-family: PingFangSC-Medium;
      font-size: 13px;
      color: #666666;
      letter-spacing: 0;
      .line {
        width: 100%;
        display: flex;
        margin-top: 5px;
        .lable {
          flex-shrink: 0;
        }
        .value {
          text-align: left;
        }
        .collect {
          color: #ffe600;
        }
      }
    }
  }
</style>
