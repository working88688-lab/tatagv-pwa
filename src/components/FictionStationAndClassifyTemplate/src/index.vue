<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/FictionStationAndClassifyTemplate/src/index.vue
 * @Date: 2023-02-24 15:36:13
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-27 17:57:29
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'FictionStationTemplate',
  }
</script>

<script lang="ts" setup>
  import FictionStationTemplate from './StationTemplate.vue'
  import FictionClassifyTemplate from './ClassifyTemplate.vue'
  import { computed } from 'vue'
  import { FictionClassifyMorePageEnum, FictionStationAboutMores } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'
  import { createSessionStorage } from '/@/utils/cache'
  import { FictionStationAndClassifyType } from '/@/models/fiction'

  const props = defineProps<{
    station: FictionStationAndClassifyType
  }>()

  const router = useRouter()
  const SS = createSessionStorage()

  const templateCom = computed(() => {
    return props.station.type === 1 ? FictionStationTemplate : FictionClassifyTemplate
  })

  function jump() {
    if (props.station.stationOrClass === 1) {
      router.push({
        path: `${FictionStationAboutMores.jump}${props.station.stationId}`,
        query: {
          name: `${props.station.stationName}`,
        },
      })
      return
    }
    SS.set('fiction_classify_tags', props.station.tagList)
    router.push({
      path: `${FictionClassifyMorePageEnum.jump}${props.station.classId}`,
      query: {
        name: `${props.station.stationName}`,
      },
    })
  }
</script>

<template>
  <section>
    <header>
      <span>{{ station.stationName }}</span>
      <a href="javascript:;" class="more" @click="jump"> 更多 </a>
    </header>
    <main :type="station.stationOrClass">
      <component :is="templateCom" :fictionList="station.fictionBaseList" />
    </main>
  </section>
</template>

<style lang="less" scoped>
  header {
    display: grid;
    grid-template: 1fr / 1fr auto;
    margin: 0 12px 10px 12px;
    align-items: center;

    span {
      font-size: 16px;
      color: #333333;
      font-size: 16px;
      letter-spacing: 0;
      text-align: left;
    }

    .more {
      // display: inline-block;
      color: #999999;
      font-size: 10px;
      display: grid;
      grid-template: 1fr / 1fr auto;
      align-items: center;
      &::after {
        display: inline-block;
        width: 8px;
        height: 12px;
        margin-left: 2px;
        content: '';
        background: url('/@/assets/comics/icon_more.png') no-repeat center center / 100% auto;
      }
    }
  }
  main[type='1'] {
    margin: 0 12px 20px;
  }

  main[type='2'] {
    position: relative;
    margin: 0 12px 20px;
  }
</style>
