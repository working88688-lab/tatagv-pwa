<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 19:36:44
 * @LastEditors: zi_qi
 * @LastEditTime: 2024-05-30 17:57:46
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Type2',
  }
</script>
<script setup lang="ts">
  import { ChoiceType, StationType } from '/@/models/home'
  import StationTitle from './StationTitle.vue'
  import { Image } from '/@/components/Image'
  import { HomeHScroll } from '/@/components/Scroll'
  import { useRouter } from 'vue-router'
  import { ChoiceInfoPageEnum } from '/@/enums/homePageEnum'
  import { homePageStore } from '/@/store/modules/home'
  const props = defineProps<{
    station: StationType
  }>()
  const router = useRouter()
  function handleInfo(choice: ChoiceType) {
    homePageStore.commitChoiceInfo(choice)
    router.push({
      path: `${ChoiceInfoPageEnum.jump}${choice.choiceId}`,
    })
  }
</script>
<template>
  <div class="type2">
    <StationTitle :station="station" />
    <HomeHScroll>
      <div class="list">
        <div class="choice" @click="handleInfo(choice)" v-for="choice in props.station.choiceList">
          <div class="cover">
            <Image :src="choice.coverImg" width="" />
          </div>
          <div class="title">{{ choice.choiceTitle }}</div>
        </div>
      </div>
    </HomeHScroll>
  </div>
</template>
<style lang="less" scoped>
  .list {
    display: inline-flex;
    padding-left: 14px;
    .choice {
      width: 368px;
      margin-right: 6px;
      .cover {
        width: 368px;
        height: 94px;
        border-radius: 5px;
        overflow: hidden;
        & > div {
          width: 100%;
          height: 100%;
        }
      }
      .title {
        width: 368px;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #cdccd1;
        letter-spacing: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-align: left;
        margin-top: 8px;
      }
    }
  }
</style>
