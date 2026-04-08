<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/components/FictionCell/src/index.vue
 * @Date: 2023-02-24 15:32:29
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-25 12:27:43
 * @Description: 
-->
<script lang="ts">
  export default {
    name: 'FictionCell',
  }
</script>

<script lang="ts" setup>
  import { FictionBaseType } from '/@/models/fiction'
  import { Image } from '/@/components/Image'
  import { FictionPlayPageEnum } from '/@/enums/pageEnum'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    fiction: FictionBaseType
  }>()
  const router = useRouter()

  function jump() {
    // jump2Play(props.comics, chapter, props.comics.chapterList.length, router)
    if (!appStore.getUserIsVipStatus) {
      appStore.commitPermissionTip({ show: true, text: '需要开通VIP才能观看哦', msg: '快去开通吧' })
      return
    }
    router.push({
      path: `${FictionPlayPageEnum.jump}${props.fiction.fictionId}/${props.fiction.chapters[0].chapterId}`,
    })
  }
</script>

<template>
  <a href="javascript:;" @click="jump" class="fictioncell">
    <div class="cover">
      <div class="content">
        <Image :src="fiction.coverImg" :fit="'cover'" />
      </div>
    </div>
    <h6 class="van-ellipsis">{{ fiction.fictionTitle }}</h6>
  </a>
</template>

<style lang="less" scoped>
  .fictioncell {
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

    h6 {
      margin: 4px 0 0 0;
      font-size: 13px;
      letter-spacing: 0.41px;
      color: #333333;
      text-align: left;
    }
  }
</style>
