<!--
 * @Author: wangdazhuang
 * @Date: 2022-07-01 15:59:05
 * @LastEditTime: 2023-04-19 09:57:31
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/setting/coms/avatarList.vue
-->
<template>
  <div class="page">
    <header>
      <button @click="close">
        <Icon name="arrow-left" size="23" />
      </button>
      <span>修改头像</span>
      <span @click="setAvatar()">保存</span>
    </header>
    <div class="avatar">
      <Avatar :src="paramters.logo ? userInfo.imgDomain + paramters.logo : ''" />
    </div>
    <div class="list" v-if="config.dataList.value.length">
      <div v-for="(item, index) in  config.dataList.value" :key="index" class="item" @click="paramters.logo = item.img">
        <Avatar :src="item.img ? userInfo.imgDomain + item.img : ''" />
        <div class=" mask" v-if="item.img == paramters.logo">
          <img src="/@/assets1/mine/avatar_check.png" width="19" height="17" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: "AvatarList",
  components: { Avatar }
}
</script>
<script lang="ts" setup>
import { systemAvatasReq } from '/@/apiFetchHooks/sys/account';

import { Icon } from 'vant'
import { computed } from 'vue'
import { Avatar } from '/@/components/Avatar';
import { appStore } from '/@/store/modules/app'
import type {
  EditUser,
} from '/@/models/sys/userModel'
const userInfo = computed(() => appStore.getUserInfoState)
const { ...config } = systemAvatasReq()
config.run()
const props = defineProps<{
  paramters: EditUser
}>()

const emits = defineEmits<{
  (event: 'close'): void
  (event: 'setAvatar', item: any): void
}>()

const setAvatar = async () => {
  emits('setAvatar', props.paramters.logo)
}
const close = () => {
  emits('close')
  const item = config.dataList.value[0]
  console.log(item.img)
}

</script>

<style lang="less" scoped>
.page {
  width: 100%;
  height: 100vh;
  background: black;
  display: flex;
  flex-direction: column;
  align-items: center;

  header {
    width: calc(100% - 20px);
    display: block;
    padding: 10px;
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #fff;
    // border-bottom: 0.5px #2c2c2f solid;
    margin-bottom: 10px;

    button {
      color: #fff;
      background: none;
      border: none;
      outline: none;
      display: flex;
      align-items: center;
    }
  }

  .avatar {
    width: 240px;
    height: 240px;
    border-radius: 120px;
    // border: 5px solid gray;
    overflow: hidden;
  }

  .list {
    width: 94%;
    margin: 0 auto;
    margin-top: 20px;
    height: calc(100vh - 290px);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-gap: 7px;
    overflow-y: scroll;

    .item {
      width: 85px;
      height: 85px;
      border-radius: 42.5px;
      overflow: hidden;
      position: relative;

      span {
        color: white;
      }

      .mask {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.6);
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }
}
</style>
