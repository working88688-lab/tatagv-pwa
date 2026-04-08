<!--
 * @Author: yin_shi_1251
 * @FilePath: /xhp/src/components/AudioPlayer/index.vue
 * @Date: 2021-10-22 15:11:39
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-02-21 14:07:17
 * @Description: 
-->
<script lang="ts">
  import { computed, onMounted, reactive, ref, watch } from 'vue'
  import { handleDownAudio } from '/@/utils/audio'

  export default {
    name: 'AudioPlayer',
  }
</script>

<script lang="ts" setup>
  const props = defineProps<{
    src: string
  }>()
  const emits = defineEmits<{
    (event: 'updateprogress', p: number): void
    (event: 'durationfinsh'): void
  }>()
  const playerRef = ref<HTMLAudioElement>()

  const audioContentList = reactive<Blob[]>([])

  const fetch = async () => {
    // const src = `${domain}${props.fictionUrl}`

    // const startRange = index * FiveM
    // const endRange = startRange + FiveM >= audioContentLength.value ? '' : startRange + FiveM
    // const Range = `bytes=${startRange}-${endRange}`
    const result = await handleDownAudio(props.src)

    // @ts-ignore
    audioContentList[0] = new Blob([result], { type: 'audio/mpeg' })
    changeAudioSrc()
  }

  const changeAudioSrc = async () => {
    const src = URL.createObjectURL(audioContentList[0])
    // playerRef.value!.src = [`${src}`]
    playerRef.value!.src = src
    // @ts-ignore
    try {
      // await playerRef.value.play()
    } catch (error) {
      console.log('errorrrrr')
      console.log(error)
    }
  }
  const updatetime = (e: any) => {
    emits('updateprogress', e.target.currentTime)
  }

  const durationchange = () => {
    emits('durationfinsh')
  }
  watch(
    () => props.src,
    () => fetch
  )

  onMounted(fetch)
</script>

<template>
  <div class="player">
    <audio
      ref="playerRef"
      preload="metadata"
      @timeupdate="updatetime"
      playsInline
      @durationchange="durationchange"
      controls
      type="audio/mpeg"
    />
  </div>
</template>

<style lang="less" scoped>
  audio {
    height: 40px;
  }
</style>
