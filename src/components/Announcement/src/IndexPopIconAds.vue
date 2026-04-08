<script lang="ts">
  export default {
    name: 'IndexPopIconAds',
  }
</script>

<script lang="ts" setup>
  import { Icon } from 'vant'
  import { computed } from 'vue'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import { AdvertisementInfo } from '/@/models/ads'
  import { adStore } from '/@/store/modules/ads'
  import { AdImage } from '/@/components/AdImage'

  const emits = defineEmits(['close'])

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.INDEX_POP_ICON])

  const ads = computed(() => adsManager.value.weightSortedAds)

  function handleClick(ad: AdvertisementInfo) {
    useAdJump(ad)
  }
</script>

<template>
  <section @click.stop v-if="ads.length">
    <main class="apps">
      <div class="appbox">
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
        <Icon name="close" @click="emits('close')" />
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
      height: calc(650vw / 3.6);
      background-image: url('/@/assets/appsbg.png');
      background-size: 100% 100%;
      position: relative;
      .appbox {
        width: calc(300vw / 3.6);
        height: calc(528vw / 3.6);
        margin: auto;
        margin-top: calc(115vw / 3.6);
        overflow: auto;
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
              color: #666;
              margin-top: calc(6vw / 3.6);
            }
          }
        }
      }
      .close {
        position: absolute;
        top: calc(40vw / 17);
        right: calc(10vw / 20);
        margin-right: -7px;
        color: var(--van-white);

        i {
          font-size: 28px;
          font-weight: 400;
        }
      }
    }
  }
</style>
