<!--
 * @Author: lichunfeng
 * @Date: 2023-10-10 17:55:16
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-11-16 16:10:51
 * @Description: 
-->
<script lang="ts">
  import { getAllStencil } from '/@/apiFetchHooks/ai'
  export default {
    name: 'StencilList',
  }
</script>
<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import Image from '/@/components/Pic/index.vue'

  const props = defineProps<{
    type: number
    classId: number
  }>()

  const emits = defineEmits<{
    (event: 'chooseStencil', data: any): void
  }>()

  const { ...config } = getAllStencil({ classId: props.classId, type: props.type })

  function chooseStencil(item: any) {
    emits('chooseStencil', item)
  }
</script>
<template>
  <PullRefreshList :config="config">
    <div class="list">
      <ul>
        <template v-for="(item, i) in config.dataList.value" :key="item.stencilId">
          <li v-if="i % 2 == 0" class="stencilItem" @click="chooseStencil(item)">
            <lazy-component class="cover">
              <Image :src="item.originalImg" />
            </lazy-component>
            <div class="name">{{ item.stencilName }}</div>
          </li>
        </template>
      </ul>
      <ul>
        <template v-for="(item, i) in config.dataList.value" :key="item.stencilId">
          <li v-if="i % 2 == 1" class="stencilItem" @click="chooseStencil(item)">
            <lazy-component class="cover">
              <Image :src="item.originalImg" />
            </lazy-component>
            <div class="name">{{ item.stencilName }}</div>
          </li>
        </template>
      </ul>
    </div>
  </PullRefreshList>
</template>
<style lang="less" scoped>
  .changeFace {
    padding: 0 14px;

    h3 {
      font-family: FZLanTingHei-M-GBK-0;
      font-size: 14px;
      letter-spacing: 0.44px;
      color: #9b9b9b;
      text-align: left;
    }
    .list {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 7px;
      ul {
        width: 100%;
        .stencilItem {
          width: 100%;
          margin-bottom: 7px;
          .cover {
            width: 100%;
            min-height: 50px;
            border-radius: 8px;
            overflow: hidden;
          }
          .name {
            width: 100%;
            font-family: FZLanTingHei-M-GBK-0;
            font-size: 13px;
            letter-spacing: 0.41px;
            color: #9b9b9b;
            margin-top: 6px;
            text-align: left;
          }
        }
      }
    }
  }
</style>
<style lang="less"></style>
