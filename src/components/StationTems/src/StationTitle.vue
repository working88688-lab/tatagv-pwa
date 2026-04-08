<!--
 * @Author: zi_qi
 * @Date: 2022-12-27 19:16:18
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-08 11:52:44
 * @Description: 
-->
<script lang="ts">
  import { CommunityPageEnum, ChartsPageEnum } from '/@/enums/pageEnum'
  export default {
    name: 'StationTitle',
  }
</script>
<script setup lang="ts">
  import { StationType } from '/@/models/home'
  import { useRouter, useRoute } from 'vue-router'
  import { ChoiceMorePageEnum, StationMorePageEnum } from '/@/enums/homePageEnum'
  import { computed } from 'vue'

  const props = withDefaults(
    defineProps<{
      station: StationType
    }>(),
    {}
  )
  const router = useRouter()
  const route = useRoute()
  const isBetween = computed(() => route.path.includes(CommunityPageEnum.jump))
  const moreText = computed(() => {
    if (isBetween.value) {
      if ([4, 5, 6].includes(props.station.type)) {
        return '查看榜单'
      } else {
        return '查看更多'
      }
    } else {
      return '更多'
    }
  })
  function handleMore(id: number, t: string, type: number) {
    if (type === 2) {
      router.push({
        path: ChoiceMorePageEnum.path,
      })
      return
    } else if (type == 4 || type == 5 || type == 6) {
      router.push({
        path: `${ChartsPageEnum.jump}${id}`,
        query: { t, s: props.station.type === 1 ? 1 : 2 },
      })
      return
    }
    router.push({
      path: `${StationMorePageEnum.jump}${id}`,
      query: { t, s: props.station.type === 1 ? 1 : 2 },
    })
  }
</script>
<template>
  <div
    class="station_title"
    :class="{ between: isBetween }"
    @click="handleMore(station.stationId, station.stationName, station.type)"
  >
    <div class="inline">
      <div class="icon"> </div>
      <div class="title">{{ station.stationName }}</div>
    </div>
    <div class="inline">
      <img src="/@/assets/home/ic_more.png" alt="" />
      <div class="more"> {{ moreText }}</div>
    </div>
  </div>
</template>
<style lang="less" scoped>
  .station_title {
    display: flex;
    align-items: center;
    margin: 20px 0 10px 14px;
    .inline {
      display: flex;
      align-items: center;
    }
    .icon {
      width: 4px;
      height: 17px;
      background: #b940ff;
    }
    .title {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #ffffff;
      letter-spacing: 0;
      margin-left: 6px;
    }
    img {
      width: 13px;
      margin-left: 10px;
    }
    .more {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #808080;
      letter-spacing: 0.6px;
      margin-left: 3px;
    }
  }
  .between {
    justify-content: space-between;
    padding-right: 14px;
  }
</style>
