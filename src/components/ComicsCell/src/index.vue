<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/ComicsCell/src/index.vue
 * @Date: 2023-02-22 15:59:02
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-25 12:30:20
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'ComicsCell',
  }
</script>

<script lang="ts" setup>
  import { ComicsType } from '/@/models/comics'
  import { Image } from '/@/components/Image'
  import { ComicsDetailPageEnum } from '/@/enums/pageEnum'
  import { appStore } from '/@/store/modules/app'
  import { useRouter } from 'vue-router'

  const props = defineProps<{
    comics: ComicsType
  }>()
  const router = useRouter()

  function jump() {
    if (!appStore.getUserIsVipStatus) {
      appStore.commitPermissionTip({ show: true, text: '需要开通VIP才能观看哦', msg: '快去开通吧' })
      return
    }
    router.push({
      path: `${ComicsDetailPageEnum.jump}${props.comics.comicsId}`,
    })
  }
</script>

<template>
  <a href="javascript:;" @click="jump" class="comicell">
    <div class="cover">
      <div class="content">
        <Image :src="comics.coverImg" :fit="'cover'" />
      </div>
    </div>
    <h6 class="van-ellipsis">{{ comics.comicsTitle }}</h6>
    <span class="tag" :end="comics.isEnd">{{ comics.isEnd ? '已完结' : '连载中' }}</span>
  </a>
</template>

<style lang="less" scoped>
  .comicell {
    position: relative;
    display: inline-block;
    width: 100%;
    overflow: hidden;
    .cover {
      position: relative;
      padding-top: 132%;
      overflow: hidden;
      border-radius: 6px;
      .content {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
      }
    }

    .tag {
      display: inline-block;
      padding: 1px 2px;
      border-radius: 4px;
      font-size: 10px;
      color: #ffffff;
      background: #f5a200;
      position: absolute;
      top: 4px;
      right: 4px;

      &[end='true'] {
        background: #f5008d;
      }
    }

    h6 {
      margin: 4px 0 0 0;
      font-size: 13px;
      letter-spacing: 0.41px;
      color: #333333;
      text-align: left;
    }
  }
</style>
