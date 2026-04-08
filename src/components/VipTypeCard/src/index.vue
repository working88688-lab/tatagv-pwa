<!--
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/components/VipTypeCard/src/index.vue
 * @Date: 2021-11-17 21:48:48
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-12-31 16:58:43
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'VipTypeCard',
  }
</script>

<script lang="ts" setup>
  import vip2 from '/@/assets/cards/icons/ic_fans_tag_zk.png'
  import vip3 from '/@/assets/cards/icons/ic_fans_tag_yk.png'
  import vip4 from '/@/assets/cards/icons/ic_fans_tag_jk.png'
  import vip5 from '/@/assets/cards/icons/ic_fans_tag_nk.png'
  import vip6 from '/@/assets/cards/icons/ic_fans_tag_yjk.png'
  import vip7 from '/@/assets/cards/icons/ic_fans_tag_ryk.png'
  import { computed } from 'vue'

  const props = defineProps<{
    type: number
  }>()

  const src = computed(() => {
    switch (props.type) {
      case 2:
        return vip2
      case 3:
        return vip3
      case 4:
        return vip4
      case 5:
        return vip5
      case 6:
        return vip6
      case 7:
        return vip7
      default:
        return ''
    }
  })
</script>

<template>
  <img :src="src" v-if="src" />
</template>

<style lang="less" scoped>
  img {
    display: inline-block;
    width: 100%;
  }
</style>
