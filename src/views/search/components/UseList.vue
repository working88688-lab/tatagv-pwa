<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:40:33
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-10-10 09:52:05
 * @Description: 
-->
<!--
 * @Author: zi_qi
 * @Date: 2023-03-03 11:40:33
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-03 11:51:15
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'UseList',
  }
</script>
<script setup lang="ts">
  import { onMounted, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { dataReporter } from '../../../modules/dataReport'
  import Atten from './Atten.vue'
  import { useFetchByKeyWord } from '/@/apiFetchHooks/fiction/search'
  import { Avatar } from '/@/components/Avatar'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { StudioInfoPageEnum } from '/@/enums/pageEnum'
  import { UserType } from '/@/models/sys/userModel'
  const props = defineProps<{ word: string; idx: number }>()
  const router = useRouter()
  const { fetchParams, ...config } = useFetchByKeyWord<UserType>({
    searchType: 5,
    searchWord: props.word,
  })
  watch([() => props.word, () => props.idx], (v) => {
    if (v[0] && v[1] === 4) {
      fetchParams.searchWord = v[0]
      config.refresh()
    }
  })
  function handleBlogger(v: number) {
    router.push({
      path: `${StudioInfoPageEnum.jump}${v}`,
    })
  }
  onMounted(() => {
    config.run()
  })
  const route = useRoute()
  const onItemClick = (item: UserType, index: number) => {
    dataReporter.keywordEvent({
      event: 'keyword_click',
      click_item_id: item.userId,
      keyword: route.params.t as string,
      click_item_type_key: 'user',
      click_item_type_name: '用户',
      click_position: index + 1,
    })
  }
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <div
        class="user"
        @click="handleBlogger(user.userId)"
        v-for="(user, index) in config.dataList.value"
      >
        <div class="ava" @click="onItemClick(user, index)">
          <Avatar :src="user.logo" />
          <div class="blo" v-if="user.blogger">
            <img src="/@/assets/home/ic_up.png" alt="" />
          </div>
        </div>
        <div class="name">{{ user.nickName }}</div>
        <Atten :user="user" />
      </div>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .list {
    width: 372px;
    margin: 15px auto 0;
    .user {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      .ava {
        width: 44px;
        height: 44px;
        position: relative;
        .blo {
          width: 13px;
          height: 13px;
          position: absolute;
          right: 0;
          bottom: 0;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
      .name {
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #ffffff;
        line-height: 22px;
        width: 250px;
        margin-left: 8px;
        text-align: left;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
  }
</style>
