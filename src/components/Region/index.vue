<template>
  <div class="page">
    <header>
      <button @click="closeRegion"><Icon name="arrow-left" /> 返回</button>
      <span>切换城市</span>
      <i style="opacity: 0">返回</i>
    </header>
    <section ref="section">
      <div class="hot">
        <div class="title">
          <!-- <img src="/@/assets/community/ic_hot_city.png" alt="" />  -->
          热门城市</div
        >
        <div class="list">
          <button
            v-for="(item, index) in regionData.listHot"
            :key="index"
            class="item"
            @click="chooseRegion(item)"
            >{{ item.name }}</button
          >
          <div class="item"></div>
          <div class="item"></div>
        </div>
      </div>
      <div class="all">
        <IndexBar :index-list="indexList">
          <div class="groups" v-for="(item, index) in regionData.listRegion" :key="index">
            <IndexAnchor :index="item[0].initial" />
            <div v-for="(ob, i) in item" :key="i" class="city" @click="chooseRegion(ob)">{{
              ob.name
            }}</div>
          </div>
        </IndexBar>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'Region',
  }
</script>
<script lang="ts" setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { IndexBar, IndexAnchor, Icon } from 'vant'
  import { regionList } from '/@/apiFetchHooks/sys/region'

  const emits = defineEmits<{
    (event: 'closeRegion'): void
    (event: 'setCode', item: any): void
  }>()
  const section = ref(null)
  const regionData = reactive<any>({
    listHot: [],
    listRegion: [],
  })
  const indexList = computed(() => regionData.listRegion.map((i: any) => i[0]['initial']))
  const getRegionData = async () => {
    const { listHot, listRegion } = await regionList()
    regionData.listHot = listHot
    regionData.listRegion = arrayGroupBy(
      listRegion.sort((a: any, b: any) => a.initial.localeCompare(b.initial)),
      'initial'
    )
  }
  const chooseRegion = (item: any) => {
    emits('setCode', item)
  }
  const closeRegion = () => {
    emits('closeRegion')
  }
  const groupBy = (array: Array<any>, f: any) => {
    let groups: any = {}
    array.forEach((o) => {
      let group = JSON.stringify(f(o))
      groups[group] = groups[group] || []
      groups[group].push(o)
    })
    return Object.keys(groups).map((group) => {
      return groups[group]
    })
  }
  const arrayGroupBy = (list: any, groupId: any) => {
    let sorted = groupBy(list, (item: any) => {
      return [item[groupId]]
    })
    return sorted
  }
  onMounted(() => {
    getRegionData()
  })
</script>

<style scoped lang="less">
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  .page {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    // background: #161824;
    // background: #252a41;
    header {
      width: 100%;
      height: 50px;
      padding: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #333;
      position: fixed;
      // position: relative;
      z-index: 10;
      button {
        color: #333;
        background: none;
        border: none;
        outline: none;
        display: flex;
        align-items: center;
      }
    }
    section {
      width: 100%;
      max-height: calc(100% - 50px);
      flex: 1;
      overflow: auto;
      padding-bottom: 50px;
      position: relative;
      top: 50px;
      .hot {
        color: #333;
        padding: 15px;
        .title {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          img {
            width: 20px;
            margin-right: 5px;
          }
        }
        .list {
          width: 100%;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;

          button {
            background: #e9eaf0;
            border: none;
            outline: none;
            margin-bottom: 10px;
            // border-radius: 20px;
            padding: 5px 8px;
            color: #999;
          }
          .item {
            width: 30%;
          }
        }
        .all {
          :deep(.van-index-anchor) {
            color: #333;
          }
        }
      }
    }
  }
  :deep(.van-index-anchor) {
    text-align: left;
    color: #333;
  }
  :deep(.van-index-anchor) {
    background: #fff;
    color: #333;
  }
  :deep(.van-index-bar__index) {
    font-size: 16px;
    line-height: 20px;
    color: #333;
  }
  .city {
    padding: 10px 15px;
    text-align: left;
    color: #333;
  }
</style>
