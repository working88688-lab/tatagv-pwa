<!--
 * @Author: lichunfeng
 * @Date: 2021-10-25 20:52:51
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-03 14:54:22
 * @Description: 
-->
<template>
  <div class="page">
    <header>
      <button class="back" @click="back" :style="{ fontSize: size16 }">
        <Icon name="arrow-left" />
        <!-- <span>返回</span> -->
      </button>
      <p class="title" :style="{ fontSize: size18 }">选择标签</p>
    </header>
    <section>
      <h2>选择片源地区<span>单选</span></h2>
      <div class="list">
        <button
          v-for="(item, i) in tagsList?.data"
          :key="i"
          class="tag"
          :class="{ active: curType.tagsId == item.tagsId }"
          @click="setType(item)"
          >{{ item.tagsTitle }}</button
        >
      </div>
      <h2>选择片源地区<span>最多选择4项</span></h2>
      <div class="list tagList">
        <button
          v-for="(item, i) in curType.tagsList"
          :key="i"
          class="tag"
          :class="{ active: isChecked(item) }"
          @click="check(item)"
          >{{ item.tagsTitle }}</button
        >
      </div>
      <button class="submit" @click="submit">确定</button>
    </section>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'VideoTags',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { Icon, Toast } from 'vant'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'
  import { getVideoTags } from '/@/apiFetchHooks/video'

  const emits = defineEmits<{
    (event: 'back'): void
    (event: 'submit', list: Array<any>): void
  }>()

  // const tagsList = ref<any>([])
  const curType = ref<any>({})
  const curTags = ref<any>([])

  const size10 = computed(() => useAdaptPx(10))
  const size16 = computed(() => useAdaptPx(16))
  const size18 = computed(() => useAdaptPx(18))
  const size25 = computed(() => useAdaptPx(25))

  const { data: tagsList } = getVideoTags()

  const setType = (item: any) => {
    curType.value = item
  }

  const check = (item: any) => {
    if (curTags.value.some((i: any) => i.tagsId == item.tagsId)) {
      curTags.value = curTags.value.filter((i: any) => i.tagsId != item.tagsId)
    } else {
      if (curTags.value.length < 4) {
        curTags.value.push(item)
      } else {
        Toast.fail('最多只能选择4个标签')
      }
    }
  }

  const isChecked = (item: any) => {
    return curTags.value.some((i: any) => i.tagsId == item.tagsId)
  }

  const submit = () => {
    emits('submit', curTags.value)
  }

  const back = () => {
    emits('back')
  }

  onMounted(() => {})
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  button {
    background: none;
    border: none;
  }
  .page {
    width: 100%;
    height: 100%;
    padding: 10px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: #14151d;

    header {
      width: 100%;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      flex-shrink: 0;
      .back {
        padding: 5px 10px;
        position: absolute;
        left: 10px;
        color: #fff;
      }
      .title {
        font-family: PingFangSC-Medium;
        color: #fff;
      }
    }
    section {
      padding: 16px;
      width: 100%;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      overflow: auto;
      h2 {
        width: 100%;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #ffffff;
        letter-spacing: 0;
        margin-bottom: 17px;
        text-align: left;
        span {
          font-family: PingFangSC-Regular;
          font-size: 11px;
          color: rgba(164, 164, 178, 0.8);
          letter-spacing: 0;
          margin-left: 3px;
        }
      }
      .list {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        .tag {
          height: 30px;
          width: 23%;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 15px;
          background: rgba(66, 55, 101, 0.6);
          font-size: 14px;
          color: #b940ff;
          margin-bottom: 10px;
          margin-right: 2%;
        }
        .active {
          color: #fff;
          background: #b93fff;
        }
      }
      .tagList {
        flex: 1;
        align-content: start;
      }
      .submit {
        border: none;
        color: #fff;
        font-size: 18px;
        padding: 10px;
        width: 80vw;
        height: 10vw;
        border-radius: 5vw;
        background-image: linear-gradient(90deg, #d47fff 5%, #8911c7 100%);
        margin: 20px 0;
      }
    }
  }
</style>
