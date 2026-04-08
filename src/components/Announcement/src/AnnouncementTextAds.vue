<script lang="ts">
  export default {
    name: 'Ann',
  }
</script>

<script lang="ts" setup>
  import { computed, onMounted } from 'vue'
  // import { appStore } from '/@/store/modules/app'
  import { Icon } from 'vant'
  import { AdPlaceEnum } from '/@/enums/adEnum'
  import { useAdJump } from '/@/hooks/web/useAdJump'
  import { adStore } from '/@/store/modules/ads'
  const emits = defineEmits(['close'])

  const adsManager = computed(() => adStore.getAdsManagers[AdPlaceEnum.ANNOUNCEMENT_TEXT])

  const ad = computed(() => adsManager.value.getAdByWeightRandom())
  // "应用中心","配置文字和超链接"
  const applicationCenterAdsManager = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.APPLICATION_CENTER]
  )

  // "福利中心","配置文字和超链接"
  const officialAdsManager = computed(
    () => adStore.getAdsManagers[AdPlaceEnum.OFFICIAL_BENEFITS_TEXT]
  )

  function translateHtml(msg: string) {
    const reg = /((http|https):\/\/[-A-Za-z0-9+&@#()/%?=~_|!:,.;]+[-A-Za-z0-9+&@#()/%=~_|])/g
    const link = msg.replace(
      reg,
      `<span  style='color:#c061f0;text-decoration:underline; cursor: pointer;' onclick=getDownLoad('$1')>$1</span>`
    )
    return link
  }

  function handleOpenOfficial() {
    const ad = officialAdsManager.value.getAdByWeightRandom()
    if (!ad) return
    useAdJump(ad)
  }
  function handleOpenApplicationCenter() {
    const ad = applicationCenterAdsManager.value.getAdByWeightRandom()
    if (!ad) return
    useAdJump(ad)
  }

  onMounted(() => {
    //@ts-ignore
    window.getDownLoad = (url: string) => {
      window.open(url)
    }
  })
</script>

<template>
  <article class="ann-text-ads" v-if="ad">
    <main class="ann-text-ads-content">
      <header>官方福利</header>
      <div class="content" v-html="translateHtml(ad?.name)" />
      <footer>
        <div
          class="btn"
          @click="handleOpenApplicationCenter"
          v-if="applicationCenterAdsManager.hasAds"
        >
          {{ adsManager.getAd()?.appCenterName || '应用中心' }}
        </div>
        <div class="btn" @click="handleOpenOfficial" v-if="officialAdsManager.hasAds">
          {{ adsManager.getAd()?.welfareCenterName || '福利中心' }}
        </div>
      </footer>
    </main>
    <button @click.stop="emits('close')">
      <Icon name="close" />
    </button>
  </article>
</template>
<style lang="less" scoped>
  .ann-text-ads {
    position: relative;
    height: 100%;
  }
  main.ann-text-ads-content {
    border-radius: 24px 26px 24px 24px;
    overflow: hidden;
    // background: url('/@/assets/sys/bg_ann_text_ad.png') no-repeat;
    background: #ffffff;

    width: 285px;
    height: 394px;
    background-size: 100% 100%;
    margin: 0 auto;
    margin-top: calc(calc(90vh - 394px) / 2);
    .content {
      height: 240px;
      width: 240px;
      margin: 0 auto;
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #333333;
      padding-top: 30px;
      text-align: left;
      white-space: pre-line;

      // 链接样式
      :deep(.link) {
        color: #007aff;
        text-decoration: underline;
        word-break: break-all;

        &:hover {
          color: #0056b3;
          text-decoration: none;
        }
      }
    }
    header {
      font-family: PingFangSC;
      font-size: 18px;
      font-weight: 600;
      font-stretch: normal;
      font-style: normal;
      line-height: 0.81;
      letter-spacing: normal;
      text-align: center;
      color: #000;
      padding-top: 40px;
    }
    footer {
      // border: solid 1px red;
      margin: 0 14px;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      // text-align: center;
      // width: 230px;
      // height: 35px;
      // margin: 8px auto 0;
      // background: #ff2600;
      // border-radius: 17.5px;
      // font-family: PingFangSC-Medium;
      // font-size: 15px;
      // color: #ffffff;
      // letter-spacing: 0.83px;
      // line-height: 35px;
    }

    footer .btn {
      width: 120px;
      height: 35px;
      border-radius: 17.5px;
      // background: #7c40ff;
      background-image: linear-gradient(to bottom, #d580ff, #8d17c9);
      font-weight: bold;
      font-size: 15px;

      color: #ffffff;
      text-align: center;
      line-height: 35px;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  button {
    position: absolute;
    top: calc(394px + calc(calc(100vh - 394px) / 2));
    left: 50%;
    border: none;
    background: none;
    i {
      font-size: 29px;
      font-weight: 400;
      // font-size: 36px;
      transform: translateX(-50%);
      color: #ffffff;
    }
  }
</style>
