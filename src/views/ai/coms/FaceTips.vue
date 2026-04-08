<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: lichunfeng
 * @LastEditTime: 2024-01-15 09:54:07
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'FaceTips',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { Slider, Toast, Icon, Uploader, Popup } from 'vant'

  const emits = defineEmits<{
    (event: 'close'): void
    (event: 'submit'): void
  }>()
</script>
<template>
  <div class="faceTips">
    <h3>请选择一张清晰人脸照</h3>
    <div class="faces">
      <img src="/@/assets/ai/ic_face1.png" alt="" />
      <img src="/@/assets/ai/ic_face2.png" alt="" />
      <img src="/@/assets/ai/ic_face3.png" alt="" />
    </div>
    <h3>照片相关说明</h3>
    <div class="tips">
      <p
        >1.您上传的图片系统仅用于视频图片合成，作品生成后，您可以在历史记录里删除您的图片平台不会拿做它用，处于您的因素考虑，当视频合成完成后，可以在历史记录里删除信息，仅您自己能看见或使用</p
      >
      <p>2.上传图片尽量清晰，上传间隔60S</p>
      <p>3.不支持多人图片，禁止上传未成年人，如发现面临封号</p>
      <p>4.为了更好的换脸视频效果，需等待20分钟左右，请谅解</p>
    </div>
    <div class="acts">
      <button @click="emits('close')">不同意</button>
      <button class="ok" @click="emits('submit')">同意并上传</button>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .faceTips {
    width: 286px;
    // height: 416px;
    padding: 25px 15px;
    border-radius: 12px;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-family: PingFangSC;
      font-size: 14px;
      font-weight: 500;
      text-align: center;
      color: #000;
      margin: 0;
      margin-bottom: 10px;
    }
    .faces {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 23px;
      img {
        width: 58px;
        margin-right: 20px;
      }
    }
    .tips {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 12px;
      line-height: 1.33;
      letter-spacing: 0.38px;
      color: #333;
    }
    .acts {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 32px;
      button {
        width: 120px;
        height: 40px;
        border-radius: 5px;
        background-color: #212326;
        font-family: PingFangSC;
        font-size: 15px;
        font-weight: 500;
        letter-spacing: 0.83px;
        color: #9b9b9b;
        border: none;
      }
      .ok {
        color: #fff;
        background-color: #7c40ff;
        margin-left: 12px;
      }
    }
  }
</style>
