<!--
 * @Author: zi_qi
 * @Date: 2022-03-02 15:35:58
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-21 17:28:06
 * @Description: 
-->

<script lang="ts">
  export default {
    name: `MeetCell`,
  }
</script>
<script lang="ts" setup>
  import { computed } from 'vue'
  import { Image } from '/@/components/Image'
  import { MeetuserType } from '/@/models/meet'
  import { useRouter } from 'vue-router'
  import { GirlInfoPageEnum } from '/@/enums/pageEnum'

  const props = withDefaults(
    defineProps<{
      meet: MeetuserType
      width: number
    }>(),
    {
      width: 47,
    }
  )
  const router = useRouter()
  function handleMeetInfo() {
    router.push(`${GirlInfoPageEnum.jump}${props.meet.meetUserId}`)
  }
</script>

<template>
  <div class="meet" @click="handleMeetInfo">
    <div class="cover">
      <Image :src="meet.logo" fit="cover" />
    </div>
    <div class="info">
      <div class="title">{{ meet.nickName }}</div>
      <div class="tags">
        <!-- {{ meet.info }} -->
        <span class="tag" v-for="tag in meet.serviceTags.slice(0, 3)" :key="tag"
          >{{ tag }}&nbsp;</span
        >
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
  * {
    box-sizing: border-box;
  }
  .meet {
    width: 166px;
    height: 224px;
    border-radius: 10px;
    position: relative;
    overflow: hidden;
    background: #fff;
    .cover {
      width: 100%;
      height: 170px;
      & > div {
        display: block;
      }
    }
    .info {
      width: 100%;
      text-align: left;
      display: flex;
      flex-direction: column;
      justify-content: end;
      padding: 10px;
      color: #333;
      .title {
        width: 100%;
        align-items: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-family: FZLTZHUNHK--GBK1-0;
        font-size: 13px;
        letter-spacing: 0.41px;
      }
      .tags {
        width: 100%;
        opacity: 0.8;
        font-family: FZLTZHUNHK--GBK1-0;
        font-size: 11px;
        color: #666666;
        letter-spacing: 0.34px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
  }
</style>
