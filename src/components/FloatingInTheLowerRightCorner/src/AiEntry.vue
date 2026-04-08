<script lang="ts"></script>
<script lang="ts" setup>
  import { useRouter } from 'vue-router'
  import { AiNewPageEnum } from '/@/views/aiIframe/enums/pageEnum'

  const router = useRouter()
  const handleJump = () => {
    router.push(AiNewPageEnum.jump)
  }
</script>

<template>
  <div class="ai-entry-wrap">
    <div class="ai-entry-img-wrap" @click="handleJump">
      <img src="/@/assets/ai/fixed_entry.gif" alt="ai-entry" />
    </div>
    <!-- <div class="close" @click.stop="show = false">
      <Icon name="clear" />
    </div> -->
  </div>
</template>

<style lang="less" scoped>
  .ai-entry-wrap {
    position: relative;
    width: 100%;
    display: grid;
    grid-template: auto / 1fr;
    justify-items: start;
    row-gap: 10px;
    padding-top: 9px;
  }
  .ai-entry-img-wrap {
    width: calc(100% - 10px);
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
  }

  .ai-entry-img-wrap img {
    width: 100%;
    // height: 100%;
    object-fit: cover;
  }
  // .close {
  //   position: absolute;
  //   top: 0;
  //   right: 0;
  // }
  // .close i {
  //   display: inline-block;
  //   width: 20px;
  //   height: 20px;
  //   font-size: 18px;
  //   z-index: 1;
  //   color: rgba(0, 0, 0, 0.6);
  // }
</style>
