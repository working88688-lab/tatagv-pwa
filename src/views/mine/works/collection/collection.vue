
<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:29:08
 * @LastEditTime: 2023-03-04 10:55:28
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/works/collection/collection.vue
-->
<template>
  <main class="long_works_view">
    <PullRefreshList :config="config" :empty-is-full="true">
      <div :class="'collectionList'">
        <div v-for="item in config.dataList.value">
          <CollectionCell :item="item" :isfromworks="true" />
        </div>
      </div>
    </PullRefreshList>
  </main>
</template>

<script lang="ts">
export default {
  name: 'Collection',
}
</script>

<script lang="ts" setup>
import { PullRefreshList } from '/@/components/PullRefreshList';
import { appStore } from '/@/store/modules/app';
import { CollectionCell } from '/@/components/CollectionCell';
import { queryUserCollectionsReq } from '/@/apiFetchHooks/account'

const { ...config } = queryUserCollectionsReq(appStore.getUserInfoState.userId)
config.run()
</script>

<style lang="less" scoped>
.long_works_view {
  padding-top: 10px;
  position: relative;

  .collectionList {
    width: 94%;
    margin: 10px auto 0;
    display: block;
  }
}
</style>

