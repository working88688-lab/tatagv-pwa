<script lang="ts">
  export default {
    name: 'Atten',
  }
</script>
<script setup lang="ts">
  import { ref } from 'vue'
  import { useFetchBloogerAtten, useFetchBloogerUnAtten } from '/@/apiFetchHooks/home'
  import { UserType } from '/@/models/sys/userModel'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    user: UserType
  }>()
  const attention = ref(props.user.attention)
  const { run: atten } = useFetchBloogerAtten()
  const { run: unatten } = useFetchBloogerUnAtten()
  async function handleAtten() {
    if (attention.value) {
      await unatten({ toUserId: props.user.userId })
      attention.value = false
    } else {
      await atten({ toUserId: props.user.userId })
      attention.value = true
    }
    appStore.commitAttentionRefresh(props.user.userId)
  }
</script>
<template>
  <div class="atten" @click="handleAtten" :class="{ dont: attention }"
    >{{ attention ? '已关注' : '关注' }}
  </div>
</template>
<style lang="less" scoped>
  .atten {
    width: 68px;
    height: 26px;
    line-height: 26px;
    background: #b93fff;
    border-radius: 6px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #ffffff;
    letter-spacing: 0;
  }
  .dont {
    background: #2c263f;
  }
</style>
