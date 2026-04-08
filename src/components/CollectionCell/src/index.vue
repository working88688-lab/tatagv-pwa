<!--
 * @Author: wangdazhuang
 * @Date: 2023-03-03 14:27:25
 * @LastEditTime: 2023-03-04 16:19:28
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/components/CollectionCell/src/index.vue
-->
<script lang="ts">
export default {
  name: 'CollectionCell',
}
</script>

<script lang="ts" setup>
import { CollectType } from '/@/models/home'
import { Image } from '/@/components/Image'
import { useNumFormat } from '/@/hooks/community/useHooks'
import { useRouter } from 'vue-router'
import { CollectInfoPageEnum } from '/@/enums/homePageEnum'
import { WorksCollectionDetailPageEnum } from '/@/enums/pageEnum'
const router = useRouter()
const props = defineProps<{
  item: CollectType,
  userId?: number
  isfromworks?: boolean
}>()


function jumpTo() {
  if (props.isfromworks) {
    router.push({
      path: `${WorksCollectionDetailPageEnum.jump}${props.item.collectionName}`
    })
    return
  }

  router.push({
    path: `${CollectInfoPageEnum.jump}${props.item.collectionName}`,
    query: { u: props.item.userId },
  })

}
</script>


<template>
  <section class="item" @click="jumpTo()">
    <div class="cover">
      <Image :src="item.collectionCoverImg" />
    </div>
    <div class="right">
      <div class="name">{{ item.collectionName }}</div>
      <div class="bbb">
        <span>{{ useNumFormat(item.realCollect ?? 0) }}人收藏</span>
        <div class="xxx">
          <img src="/@/assets1/mine/collection_icon.png" alt="">
          <span class="video-num">共{{ useNumFormat(item.videoNum) }}个视频</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped>
.item {
  width: 100%;
  margin-bottom: 15px;
  height: 104px;
  display: flex;
  align-items: center;

  .cover {
    width: 182px;
    height: 104px;
    overflow: hidden;
    border-radius: 3px;
  }

  .right {
    height: 90px;
    margin-left: 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;

    .name {
      color: white;
      font-size: 13px;
    }

    .bbb {
      height: 30px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      font-size: 11px;
      color: #A4A4B2;

      .xxx {
        margin-top: 3px;
        display: flex;
        align-items: center;

        img {
          width: 12px;
          height: 12px;
        }

        .video-num {
          margin-left: 5px;
        }
      }
    }
  }
}
</style>
