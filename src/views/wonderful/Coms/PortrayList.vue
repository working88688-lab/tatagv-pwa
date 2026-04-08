<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/wonderful/Coms/PortrayList.vue
 * @Date: 2023-03-03 11:45:02
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-30 11:52:21
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PortrayList',
  }
</script>

<script lang="ts" setup>
  import { useFetchPortrayClassifyPictureList } from '/@/apiFetchHooks/portray'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { PortrayCell } from '/@/components/PortrayCell'
  import { random } from 'lodash-es'

  const props = defineProps<{
    classId?: number
  }>()

  const { ...config } = useFetchPortrayClassifyPictureList(props.classId)
</script>

<template>
  <section class="lbox">
    <PullRefreshList :config="config">
      <ul class="listddd">
        <li v-for="(portray, idx) in config.dataList.value ?? []" class="item" :i="random(0, 1)">
          <PortrayCell :portray="portray" :idx="idx" :key="portray.portrayPicId + idx" />
        </li>
      </ul>
    </PullRefreshList>
  </section>
</template>

<style lang="less" scoped>
  .lbox {
    margin: 0 12px;
    padding-top: 20px;
  }
  .listddd {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-flow: row dense;
    grid-auto-rows: 10px;
    column-gap: 7px;
    row-gap: 8px;

    li {
      position: relative;
    }

    .item:first-child {
      grid-row: auto / span 16 !important;
    }
    .item:nth-child(2) {
      grid-row: auto / span 10 !important;
    }

    .item[i='0'] {
      grid-row: auto / span 16;
    }
    .item[i='1'] {
      grid-row: auto / span 10;
    }
  }
</style>
