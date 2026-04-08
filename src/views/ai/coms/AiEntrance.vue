<!--
 * @Author: yin_shi_1251
 * @FilePath: /new_box_app/src/views/ai/coms/AiEntrance.vue
 * @Date: 2022-03-08 16:27:49  
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-11-16 15:01:37
 * @Description: 
-->
<script setup lang="ts">
  import { computed, reactive, ref, watch } from 'vue'
  import { Icon } from 'vant'
  import { appStore } from '/@/store/modules/app'
  import { useRouter, useRoute } from 'vue-router'
  import { AiNewPageEnum } from '/@/views/aiIframe/enums/pageEnum'
  import // CommunityPageEnum,
  // CommunityPageEnum,
  // DynamicDetailsPageEnum,
  // PlayPageEnum,
  // HomePageEnum,
  // SearchPageEnum,
  '/@/enums/pageEnum'
  import Image from '/@/components/Pic/index.vue'

  const aiEntranceConfig = computed(() => appStore.getAiEntranceConfig)
  const showAiDoor = ref(true)
  const handShowAiDoor = ref(true)
  const route = useRoute()
  const router = useRouter()
  const aiNeedRoutes = reactive<any>([
    // CommunityPageEnum.jump, SearchPageEnum.jump
  ])

  watch(
    () => route.path,
    (v: any) => {
      if (aiNeedRoutes.includes(v)) {
        showAiDoor.value = true
      } else {
        showAiDoor.value = false
      }
    },
    { immediate: true }
  )
</script>

<template>
  <div
    class="aiDoor"
    v-if="aiEntranceConfig"
    v-show="aiEntranceConfig.status && showAiDoor && handShowAiDoor"
    @click="router.push(AiNewPageEnum.jump)"
  >
    <Image class="aiEntrance" :src="aiEntranceConfig.img" />
    <div class="close" @click.stop="handShowAiDoor = false">
      <Icon name="cross" />
    </div>
  </div>
</template>

<style lang="less">
  .aiDoor {
    position: relative;
    width: 80px;
    height: 80px;
    position: fixed;
    right: 15px;
    bottom: 100px;
    z-index: 100;
    .aiEntrance {
      width: 80px;
      height: 80px;
    }
    .close {
      width: 16px;
      height: 16px;
      border-radius: 8px;
      position: absolute;
      top: -5px;
      right: -5px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 10px;
      color: #000;
      background: rgba(255, 255, 255, 0.7);
    }
  }
  .heigher {
    bottom: 80px;
  }
</style>
