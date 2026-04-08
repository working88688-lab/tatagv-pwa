<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-08 14:37:33
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/works/index.vue
-->
<template>
  <Page :loading="false" class="works_view">
    <button class="button" @click="router.go(-1)">
      <Icon name="arrow-left" size="22" color="#fff" />
    </button>
    <div class="short_button" :class="{ short_editing: shortEditing }" v-if="modelActive == 1 && display_short_button"
      @click="shortEditing = !shortEditing">{{
        shortEditing ? '取消' : '管理' }}
    </div>


    <div class="short_button" :class="{ short_editing: longEditing }" v-if="modelActive == 0 && display_long_button"
      @click="longEditing = !longEditing">{{
        longEditing ? '取消' : '管理' }}
    </div>

    <Tabs class="works_tabs" v-model:active="modelActive" sticky animated :lazy-render="true" background="none">
      <Tab title="长视频" class="tabTitle">
        <Long v-if="checkIsRender(0)" @displayEdit="check_long__display" :editing="longEditing" :start-action="longAction"
          :is-all="longAll" @display-delete-done="longdeletedone()" />
      </Tab>
      <Tab title="短视频" class="tabTitle">
        <Short v-if="checkIsRender(1)" @displayEdit="check_short_display" :editing="shortEditing"
          :start-action="shortAction" :is-all="shortAll" @display-delete-done="shortdeletedone" />
      </Tab>
      <Tab title="合集" class="tabTitle">
        <Collection v-if="checkIsRender(2)" />
      </Tab>
    </Tabs>
    <div class="add" v-if="modelActive == 2" @click="jumptonewcollection()">创建合集</div>

    <div class="short-eitd-bar" v-if="modelActive == 1 && shortEditing">
      <div class="eidtbtn" @click="shortAll = !shortAll">{{ !shortAll ? '全选' : '取消全选' }}</div>
      <div class="eidtbtn  delete" @click="short_delete_action()">删除</div>
      <div class="line"></div>
    </div>


    <div class="short-eitd-bar" v-if="modelActive == 0 && longEditing">
      <div class="eidtbtn" @click="longAll = !longAll">{{ !longAll ? '全选' : '取消全选' }}</div>
      <div class="eidtbtn  delete" @click="long_delete_action()">删除</div>
      <div class="line"></div>
    </div>



  </Page>
</template>

<script lang="ts">
import { MineworksPageEnum, CreateCollectionPageEnum } from '/@/enums/pageEnum'
import { useVanTabsProps } from '/@/hooks/web/useVanTabsProps';
import Long from './long/long.vue'
import Short from './short/short.vue'
import Collection from './collection/collection.vue'
import { ref } from 'vue';
export default {
  name: MineworksPageEnum.name,
}
</script>

<script lang="ts" setup>
import Page from '/@/layouts/page'
import { Tab, Tabs, Icon } from 'vant'
import { useRouter } from 'vue-router';
const { modelActive, checkIsRender } = useVanTabsProps(0)
const router = useRouter()

const display_short_button = ref(false)
const shortEditing = ref(false)
const shortAll = ref(false)
const shortAction = ref(false)

const check_short_display = (flag: boolean) => {
  display_short_button.value = flag
  if (!flag) {
    shortEditing.value = false
    shortAll.value = false
    shortAction.value = false
  }
}

function short_delete_action() {
  shortAction.value = true
}


const display_long_button = ref(false)
const longEditing = ref(false)
const longAll = ref(false)
const longAction = ref(false)

const check_long__display = (flag: boolean) => {
  display_long_button.value = flag
  if (!flag) {
    longEditing.value = false
    longAll.value = false
    longAction.value = false
  }
}

function longdeletedone() {
  longEditing.value = false
}

function shortdeletedone() {
  shortEditing.value = false
}

function long_delete_action() {
  longAction.value = true
}

function jumptonewcollection() {

  router.push({ path: CreateCollectionPageEnum.jump })
}
</script>

<style lang="less" scoped>
.works_view {
  .button {
    z-index: 100;
    position: fixed;
    left: 15px;
    top: 12px;
    outline: none;
    display: flex;
    align-items: center;
    left: 0;
    background: none;
    border: none;
  }

  .short_button {
    z-index: 100;
    position: fixed;
    right: 15px;
    top: 12px;
    font-size: 14px;
    color: #A4A4B2;
  }

  .short_editing {
    z-index: 100;
    position: fixed;
    right: 15px;
    top: 12px;
    font-size: 14px;
    color: #B93FFF;
  }

  .add {
    position: fixed;
    bottom: 5vh;
    left: 4%;
    height: 40px;
    width: 92%;
    z-index: 100;
    background: #FEF100;
    border-radius: 20px;
    font-size: 16px;
    color: #0C0935;
    line-height: 40px;
    font-weight: bold;
  }

  .short-eitd-bar {
    position: fixed;
    bottom: 2vh;
    height: 60px;
    left: 0;
    width: 100%;
    border-top: 1px solid #292A31;
    z-index: 100;
    display: flex;
    background-color: black;

    .eidtbtn {
      width: 50%;
      font-size: 16px;
      color: #FFFFFF;
      line-height: 60px;
    }

    .delete {
      color: #B93FFF;
    }

    .line {
      position: absolute;
      left: 50%;
      width: 1px;
      height: 25px;
      top: 17.5px;
      background: #292A31;
    }
  }
}
</style>
<style lang="less">
.works_view {
  .van-tabs {
    .van-tabs__wrap {
      position: relative;

      .van-tabs__nav {
        width: 230px;
        margin: 0 auto;

        .van-tab {
          font-size: 16px;
          color: #A4A4B2;
        }

        .van-tab--active {
          color: white;
          font-weight: medium;
        }

        .van-tabs__line {
          display: none;
        }
      }
    }
  }
}
</style>