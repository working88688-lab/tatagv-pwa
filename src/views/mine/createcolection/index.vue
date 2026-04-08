<!--
 * @Author: zi_qi
 * @Date: 2021-12-09 11:44:22
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-08 20:49:40
 * @Description: 
-->

<script lang="ts">
export default {
  name: CreateCollectionPageEnum.name,
}
</script>

<script setup lang="ts">
import Page from '/@/layouts/page/'
import { HeaderTab } from '/@/components/HeaderTab'
import { onMounted, reactive } from 'vue'
import { ref } from 'vue'
import { Toast, Field } from 'vant'
import { UploaderImg } from '/@/components/UploaderImg'
import { userCreateSeries } from '/@/apiFetchHooks/account/index'
import { SeriesParams } from '/@/models/mine/collect'

import { CreateCollectionPageEnum } from '/@/enums/pageEnum'
import { useRouter } from 'vue-router'
const createform = reactive<SeriesParams>({} as SeriesParams)
const router = useRouter()
const { run: createWelfare } = userCreateSeries()
function fileSuccess(v: string) {
  createform.collectionCoverImg = v
}
async function handleCreate() {
  if (!createform.collectionName) {
    Toast('名称不能为空')
    return
  }
  if (!createform.collectionCoverImg) {
    Toast('上传封面')
    return
  }
  Toast.loading({
    message: '....',
    forbidClick: true,
  })

  await createWelfare(createform)
  Toast.clear()
  Toast('创建成功')
  router.back()
}

</script>

<template>
  <Page :loading="false" class="view">
    <HeaderTab title="创建合集">
    </HeaderTab>
    <div class="title_label">合集名称<span>(标题要与上传的视频内容相符)</span></div>
    <Field name="picker" maxlength="10" placeholder="输入10个字以内" class="field1" v-model="createform.collectionName" />
    <div class="title_label">合集封面</div>
    <div class="img_cover">
      <UploaderImg :limit="1" @fileSuccess="fileSuccess" />
    </div>
    <div class="submit_btn" @click="handleCreate">创建合集</div>

  </Page>
</template>

<style lang="less" scoped>
.view {
  .title_label {
    text-align: left;
    font-family: PingFangSC-Medium;
    font-size: 16px;
    color: #ffffff;
    letter-spacing: 0;
    font-weight: 700;
    margin-left: 3%;
    margin-top: 20px;
    margin-bottom: 20px;

    span {
      opacity: 0.5;
      font-family: PingFangSC-Regular;
      font-size: 11px;
      color: #ffffff;
      letter-spacing: 0;
      margin-left: 5px;
    }
  }

  .img_cover {
    width: 160px;
    margin-left: 3%;
  }

  .submit_btn {
    position: fixed;
    left: 3%;
    width: 94%;
    bottom: 5vh;
    height: 40px;
    background: #FEF100;
    box-shadow: 0 3px 5px 0 rgba(69, 69, 69, 0.05);
    border-radius: 20px;
    border-radius: 20px;
    line-height: 40px;
    text-align: center;
    font-weight: 700;
  }



  .field1::after {
    border: none;
  }

}
</style>

<style lang="less">
.field1 {
  display: inline-block;
  width: 94%;
  color: #fff;
  margin: 0 auto;
  background: #202333;
  border-radius: 6px;
  font-size: 15px;

  .van-field__body {
    .van-field__control {
      color: white;
    }
  }

  &::after {
    display: none;
  }
}
</style>
