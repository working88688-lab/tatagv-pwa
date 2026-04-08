<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 10:34:33
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-05-30 17:54:09
 * @Description: 
-->
<script lang="ts">
  export default {
    name: ChoiceMorePageEnum.name,
  }
</script>
<script setup lang="ts">
  import { ChoiceInfoPageEnum, ChoiceMorePageEnum } from '/@/enums/homePageEnum'
  import Page from '/@/layouts/page'
  import { Sticky, Icon } from 'vant'
  import { useRouter } from 'vue-router'
  import { useFetchChoiceMore } from '/@/apiFetchHooks/home'
  import { onMounted } from 'vue'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { Image } from '/@/components/Image'
  import { homePageStore } from '/@/store/modules/home'
  import { ChoiceType } from '/@/models/home'
  const router = useRouter()
  const { ...config } = useFetchChoiceMore()
  function handleBack() {
    router.back()
  }

  function handleInfo(choice: ChoiceType) {
    homePageStore.commitChoiceInfo(choice)
    router.push({
      path: `${ChoiceInfoPageEnum.jump}${choice.choiceId}`,
    })
  }
  onMounted(() => {
    config.run()
  })
</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="box">
        <div class="back" @click="handleBack">
          <Icon name="arrow-left" color="#fff" size="24" />
        </div>
        <div class="ttt">精彩专题</div>
      </div>
    </Sticky>
    <PullRefreshList :config="config">
      <div class="list">
        <div class="choice" @click="handleInfo(choice)" v-for="choice in config.dataList.value">
          <div class="t">
            <div class="icon"></div>
            <div class="title">{{ choice.choiceTitle }}</div>
          </div>
          <div class="cover">
            <Image :src="choice.coverImg" width="" />
          </div>
        </div>
      </div>
    </PullRefreshList>
  </Page>
</template>
<style lang="less" scoped>
  .box {
    height: 50px;
    width: 400px;
    background-image: linear-gradient(270deg, #ad54ae 0%, #5265b0 100%);
    line-height: 50px;
    position: relative;
    .ttt {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
    }
    .back {
      width: 10px;
      height: 20px;
      position: absolute;
      left: 14px;
      top: 4px;
    }
  }
  .list {
    margin: 20px auto 0;
    .choice {
      margin-bottom: 20px;
    }
    .t {
      width: 372px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      .icon {
        width: 4px;
        height: 17px;
        background: #b940ff;
        margin-right: 6px;
      }
      .title {
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
    .cover {
      width: 100%;
      height: 94px;
      margin-top: 10px;
      & > div {
        width: 100%;
        height: 100%;
      }
    }
  }
</style>
