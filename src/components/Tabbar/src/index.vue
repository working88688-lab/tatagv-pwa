<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/Tabbar/src/index.vue
 * @Date: 2021-09-07 22:04:40
 * @Description: 
-->
<script setup lang="ts">
  import { Tabbar, TabbarItem } from 'vant'
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  import * as PageEnum from '/@/enums/pageEnum'

  import { dataReporter } from '../../../modules/dataReport'
  import ad_n from '/@/assets/tabbar/w/ad_n.png'
  import ad_y from '/@/assets/tabbar/w/ad_y.png'
  import girl_n from '/@/assets/tabbar/w/girl_n.png'
  import girl_y from '/@/assets/tabbar/w/girl_y.png'
  import home_n from '/@/assets/tabbar/w/home_n.png'
  import home_y from '/@/assets/tabbar/w/home_y.png'
  import mine_n from '/@/assets/tabbar/w/mine_n.png'
  import mine_y from '/@/assets/tabbar/w/mine_y.png'
  import xxtv_n from '/@/assets/tabbar/w/xxtv_n.png'
  import xxtv_y from '/@/assets/tabbar/w/xxtv_y.png'

  const route = useRoute()

  const tabbarItems = computed(() => {
    return [
      {
        path: PageEnum.HomePageEnum.path,
        icon: {
          def: home_n,
          active: home_y,
        },
        title: '首页',
      },
      {
        path: PageEnum.WonderfulPageEnum.path,
        icon: {
          def: xxtv_n,
          active: xxtv_y,
        },
        title: '短视频',
      },

      {
        path: PageEnum.CommunityPageEnum.path,
        icon: {
          def: girl_n,
          active: girl_y,
        },
        title: '发现',
      },
      // acc,
      {
        path: PageEnum.AdAppsPageEnum.path,
        icon: {
          def: ad_n,
          active: ad_y,
        },
        title: '应用',
      },
      {
        path: PageEnum.MinePageEnum.path,
        icon: {
          def: mine_n,
          active: mine_y,
        },
        title: '我的',
      },
    ]
  })

  const paths = computed(() => {
    return tabbarItems.value.map(({ path }) => path)
  })

  const isView = computed(() => {
    // @ts-ignore
    return paths.value.includes(route.path)
  })
</script>

<script lang="ts">
  export default {
    name: 'Tabbar',
  }
  const onClick = (e: any, t: any) => {
    dataReporter.navigateEvent({
      e,
      event: 'navigation',
      navigation_key: t.path.replace('/', ''),
      navigation_name: t.title,
    })
  }
</script>
<template>
  <!-- <div class="tttttttabbar"> -->
  <Tabbar route v-if="isView" :border="false" class="sr-tabbar">
    <TabbarItem
      v-for="t in tabbarItems"
      :key="t.path"
      replace
      :to="t.path"
      @click="(e: any) => onClick(e,t)"
    >
      <span>{{ t.title }}</span>
      <template #icon="props">
        <img :src="props.active ? t.icon.active : t.icon.def" />
      </template>
    </TabbarItem>
  </Tabbar>

  <!-- </div> -->
</template>

<style lang="less" scoped>
  .tttttttabbar {
    background: #000;
  }
</style>

<style lang="less">
  :root {
    --van-tabbar-item-active-color: #000;
    --van-tabbar-item-text-color: #bdc1cd;
  }

  .sr-tabbar {
    background-color: #fff;
    z-index: 0;
    letter-spacing: 0;
    height: 77px;
    z-index: 1000;
    background: #262626;
    box-shadow: 0 -2px 8px 0 #121212;

    .van-tabbar-item {
      font-family: PingFangSC-Regular;
      font-size: 11px;
      color: #ffffff;
      letter-spacing: 0;
    }
    .van-tabbar-item--active {
      font-family: PingFangSC-Medium;
      font-size: 11px;
      color: #c061f0;
      letter-spacing: 0;
    }
  }

  .van-tabbar-item {
    font-family: PingFangSC;
    font-size: 11px;
    font-weight: 500;

    .van-tabbar-item__icon img {
      width: 26px;
      height: 26px;
      margin-bottom: 2px;
    }
  }

  .van-tabbar-item--active {
    background: none;
  }
</style>

<style lang="less" scoped></style>
