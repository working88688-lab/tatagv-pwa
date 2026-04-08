<!--
 * @Author: lichunfeng
 * @Date: 2021-12-09 19:30:09
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-22 11:29:25
 * @Description: 
-->
<template>
  <div class="popContainer">
    <h3 class="info">请输入联系方式</h3>
    <textarea
      v-model.trim="unLockParams.contactDetails"
      cols="30"
      rows="2"
      :placeholder="placeholder"
    ></textarea>
    <div class="as">
      <button @click="close">取消</button>
      <button class="pay" @click="handlePay">确定</button>
    </div>
  </div>
</template>

<script lang="ts">
  import { meetLock } from '/@/apiFetchHooks/callGirl'
  export default {
    name: 'MeetHer',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Toast } from 'vant'

  const props = defineProps<{
    meetUserId: number | string
  }>()

  const emits = defineEmits<{
    (event: 'close'): void
    (event: 'success'): void
  }>()

  const placeholder = ref('请输入联系方式，稍后为您提供裸聊服务')
  const unLockParams = reactive<any>({
    meetUserId: props.meetUserId,
    contactDetails: '',
  })

  const close = () => {
    emits('close')
  }

  const handlePay = async () => {
    if (!unLockParams.contactDetails) {
      Toast.fail(`请输入联系方式！`)
      return
    }
    const res = await meetLock(unLockParams)
    emits('success')
  }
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
  .popContainer {
    width: 286px;
    height: 211px;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    h3 {
      font-family: PingFangSC-Semibold;
      font-size: 18px;
      color: #333333;
      letter-spacing: 0;
    }
    textarea {
      padding: 8px;
      min-height: 64px;
      background: #e6e6e6;
      border-radius: 6px;
      border: none;
    }
    .as {
      width: 100%;
      display: flex;
      justify-content: space-around;
      button {
        width: 120px;
        height: 40px;
        border-radius: 20.5px;
        background: #e6e6e6;
        border: none;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #959595;
        letter-spacing: 0;
      }
      .pay {
        color: #fff;
        background: #f5008d;
      }
    }
  }
</style>
