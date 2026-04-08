<!--
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/components/PortrayCell/src/index.vue
 * @Date: 2023-03-03 15:35:35
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-30 11:54:53
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'PortrayCell',
  }
</script>

<script lang="ts" setup>
  import { ProtrayBaseType } from '/@/models/portray'
  import { Image } from '/@/components/Image'
  import { computed } from 'vue'
  import { random } from 'lodash-es'
  import { PortrayDetailPageEnum } from '/@/enums/pageEnum'

  const props = defineProps<{
    portray: ProtrayBaseType
    idx: number
  }>()

  const style = computed(() => {
    if ([0].includes(props.idx)) return 0
    if ([1].includes(props.idx)) return 1
    return random(0, 1)
  })
</script>

<template>
  <RouterLink :to="`${PortrayDetailPageEnum.jump}${portray.portrayPicId}`" class="cell" :s="style">
    <Image :src="portray.coverImg" fit="cover" />
    <span>{{ portray.imgNum }}</span>
    <h6 class="van-multi-ellipsis--l2">{{ portray.title }}</h6>
  </RouterLink>
</template>

<style lang="less" scoped>
  .cell {
    display: inline-block;
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    border-radius: 6px;
    overflow: hidden;
    & > div {
      width: 100%;
      height: 100%;
    }
    span {
      display: inline-block;
      position: absolute;
      padding: 2px 10px;
      top: 9px;
      right: 9px;
      background: rgba(0, 0, 0, 0.3);
      color: #ffffff;
      border-radius: 10px;
      font-size: 10px;
    }

    h6 {
      margin: 0;
      font-size: 11px;
      color: #ffffff;
      letter-spacing: 0.34px;
      text-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 4px;
      text-align: left;
    }
    // .content {
    //   position: absolute;
    //   width: 100%;
    //   height: 100%;
    // }
    // display: inline-block;
    // position: relative;
    // width: 100%;
    // overflow: hidden;

    // .cover {
    //   position: relative;
    //   padding-top: 130.7%;
    //   overflow: hidden;
    //   border-radius: 4px;
    //   .content {
    //     position: absolute;
    //     top: 0;
    //     right: 0;
    //     bottom: 0;
    //     left: 0;
    //   }
    // }

    // &[s='1'] .cover {
    //   padding-top: 74%;
    // }
  }
</style>
