<!--
 * @Author: zi_qi
 * @Date: 2021-12-07 15:27:18
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-02 19:42:43
 * @Description: 
-->
<template>
  <Sticky>
    <div class="header_tab" :class="{ whiteSkin: headerProps.whiteskin }" :style="{
      backgroundColor: headerProps.whiteskin ? '#fff' : '#14151D',
      borderBottomWidth: hideBottomBorder ? '0' : '1px',
      color: headerProps.whiteskin ? '#000' : '#fff'
    }">
      <div class="tab_back" @click="handleBack">
        <div class="back_img">
          <Icon name="arrow-left" :color="whiteskin ? '#000' : '#fff'" />
        </div>
      </div>
      <div class="tab_title">{{ headerProps.title }}</div>
      <slot />
    </div>
  </Sticky>
</template>
<script lang="ts" setup>
import { Sticky, Icon } from 'vant'
import { useRouter } from 'vue-router'

const headerProps = withDefaults(
  defineProps<{
    title: string | any
    hideBottomBorder?: boolean
    whiteskin?: boolean
  }>(),
  {
    hideBottomBorder: false,
    whiteskin: false
  }
)

const router = useRouter()

function handleBack() {
  router.back()
}
</script>
<style lang="less" scoped>
.header_tab {
  height: 50px;
  font-size: 17px;
  letter-spacing: 0;
  position: relative;

  .tab_back {
    display: flex;
    align-items: center;
    position: absolute;
    z-index: 999;
    top: 0;
    left: 3%;
    height: 50px;

    .back_img {
      font-size: 24px;
    }
  }

  .tab_title {
    width: 80%;
    height: 50px;
    position: absolute;
    top: 0;
    left: 10%;
    text-align: center;
    line-height: 50px;
    font-size: 18px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.whiteSkin {
  background-color: white;
  border: none;
  color: #000;
}
</style>
