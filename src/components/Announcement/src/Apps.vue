<!--
 * @Author: yin_shi_1251
 * @FilePath: /baozoushipin_app/src/components/Announcement/src/Apps.vue
 * @Date: 2024-03-13 12:23:37
 * @LastEditors: lichunfeng duuuuufu@gmail.com
 * @LastEditTime: 2025-07-01 16:07:11
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'Apps',
  }
</script>

<script lang="ts" setup>
  import { Icon } from 'vant'
  import { computed } from 'vue'
  import { AdImage } from '/@/components/AdImage'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import { AdvertisementInfo } from '/@/models/ads'
  import { adStore } from '/@/store/modules/ads'
  const emits = defineEmits<{
    (event: 'closed'): void
  }>()

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INDEX_POP_ICON])

  // 使用类型断言确保类型正确
  const ads = computed<AdvertisementInfo[]>(() => adsManager.value.weightSortedAds)
  console.log(ads, 'ads')
  function handleClick(ad: AdvertisementInfo) {
    useAdJump(ad)
  }
</script>

<template>
  <section @click="emits('closed')">
    <main class="apps">
      <div class="appbox" @touchmove.stop>
        <ul>
          <li v-for="(app, idx) in ads" :key="idx" @click.stop="handleClick(app)">
            <div class="icon">
              <AdImage :ad="app" />
            </div>
            <div class="name van-ellipsis">{{ app.name }}</div>
          </li>
        </ul>
      </div>
      <div class="close">
        <Icon name="close" @click="emits('closed')" />
      </div>
    </main>
  </section>
</template>

<style lang="less" scoped>
  section {
    width: 100vw;
    height: 100%;
    z-index: 600;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    main {
      width: calc(332vw / 3.6);
      height: calc(600vw / 3.6);
      background-image: url('/@/assets/appsbg.png');
      background-size: 100% 100%;
      position: relative;
      overflow: auto;
      // padding-bottom: 120px;

      .appbox {
        width: calc(300vw / 3.6);
        height: calc(480vw / 3.6);
        margin: auto;
        margin-top: calc(115vw / 3.6);
        overflow: auto;
        // padding-bottom: 120px;
        ul {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: calc(6vw / 3.6);
          li {
            width: calc(70vw / 3.6);
            .icon {
              width: calc(70vw / 3.6);
              height: calc(70vw / 3.6);
              border-radius: calc(10vw / 3.6);
              overflow: hidden;
              & > div {
                width: 100%;
                height: 100%;
              }
            }
            .name {
              font-size: 12px;
              text-align: center;
              color: #fff;
              margin-top: calc(6vw / 3.6);
            }
          }
        }
      }
      .close {
        position: absolute;
        top: calc(40vw / 3.6);
        right: calc(10vw / 3.6);
        color: var(--van-white);

        i {
          font-size: 28px;
          font-weight: 400;
        }
      }
    }
  }
</style>
