<!--
 * @Author: lichunfeng
 * @Date: 2021-10-25 20:52:51
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-03 15:34:45
 * @Description: 
-->
<template>
  <Page :loading="false" class="postPage">
    <header>
      <button class="back" @click="back">
        <Icon name="arrow-left" />
        <!-- <span>返回</span> -->
      </button>
      <p class="title">上传短视频</p>
    </header>
    <section>
      <div class="mideaBox">
        <div class="title">添加封面<span class="purple">*必传</span></div>
        <Uploader
          v-model="imgList"
          :max-count="maxPic"
          :after-read="afterRead"
          :max-size="picMaxSize * 1024"
          @oversize="onOversize"
          preview-size="116"
          ><div class="addPicBtn">+</div></Uploader
        >
        <div class="tips">直接影响点击率，务必简介，突出吸引力</div>
      </div>
      <div class="mideaBox">
        <div class="title">添加视频<span class="purple">*必传</span></div>
        <VideoUp
          :key="resetUp"
          @uploadStart="uploadStart"
          @upCancle="upCancle"
          @fileSuccess="fileSuccess"
        />
        <div class="tips"
          >最大150mb，最低20秒，时间越长，通过率越高，宽高比例9:16到9:20，格式必须为MP4</div
        >
      </div>
      <div class="setItem">
        <div class="title purple price">
          <p>是否为收费视频</p>
          <Switch v-model="nofree" size="23px" active-color="#B940FF" inactive-color="#1F202C" />
        </div>
        <input
          v-if="nofree"
          class="input"
          type="number"
          v-model="videoParams.price"
          placeholder="请输入你的意向售价 1金币=1元"
        />
      </div>
      <div class="setItem">
        <div class="title">视频标题<span class="purple">*必选，最多30字</span></div>
        <input class="input" v-model.trim="videoParams.title" placeholder="请输入视频标题" />
      </div>
      <div class="setItem">
        <div class="title">设置片源标签<span class="purple">*必选</span></div>
        <div class="list">
          <button class="item tip" @click="tagsShow = true">选择标签</button>
          <div v-for="(item, i) in curTags" :key="i" class="item">{{ item.tagsTitle }}</div>
        </div>
      </div>
      <div class="submit">
        <div class="ruls">
          <button class="btn" @click="readRuls = !readRuls">
            <img v-if="readRuls" src="/@/assets/sys/ic_select_active.png" alt="" />
            <img v-else src="/@/assets/sys/ic_select.png" alt="" />
          </button>
          <span>请阅读并遵守</span>
          <button class="purple" @click="rulsShow = true">《上传须知》</button>
        </div>
        <button class="sendPost" :disabled="uploading" @click="sendPost">
          <img src="/@/assets/sys/ic_video_post.png" alt="" />
        </button>
      </div>
    </section>
  </Page>
  <Popup
    v-model:show="rulsShow"
    teleport="body"
    position="right"
    :style="{ width: '100%', height: '100%' }"
  >
    <VideoRuls v-if="rulsShow" @back="rulsShow = false" />
  </Popup>
  <Popup
    v-model:show="tagsShow"
    teleport="body"
    position="right"
    :style="{ width: '100%', height: '100%' }"
  >
    <VideoTags @back="tagsShow = false" @submit="submitTags" />
  </Popup>
</template>

<script lang="ts">
  import { VideoPosterPageEnum } from '/@/enums/pageEnum'

  export default {
    name: VideoPosterPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed } from 'vue'
  import { Uploader, Toast, Popup, Icon, Switch } from 'vant'
  import Page from '/@/layouts/page'
  import { appStore } from '/@/store/modules/app'
  import { VideoUp } from '/@/components/VideoUpold'
  import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import { addVideo } from '/@/apiFetchHooks/video/index'
  import VideoRuls from './coms/videoRuls.vue'
  import router from '/@/router'
  import VideoTags from './coms/videoTags.vue'

  const props = defineProps<{
    type: number
  }>()

  const emits = defineEmits<{
    (event: 'success'): void
  }>()

  const userInfo = computed(() => appStore.getUserInfoState)
  const picMaxSize = ref(800)
  const imgList = ref([])
  const maxPic = ref(1)
  const uploading = ref(false)
  const resetUp = ref(1)
  const readRuls = ref(false)
  const rulsShow = ref(false)
  const nofree = ref(false)
  const tagsShow = ref(false)
  const curTags = ref<any>([])
  const videoParams = reactive<any>({
    checkSum: '',
    coverImg: [],
    id: '',
    playTime: 0,
    price: undefined,
    size: 0,
    tagTitles: [],
    title: '',
    videoUrl: '',
    videoMark: 2,
  })

  const afterRead = (file: any) => {
    // 此时可以自行将文件上传至服务器
    uploading.value = true
    if (file.length == undefined) {
      upImg(file)
    } else {
      for (var i = 0; i < file.length; i++) {
        upImg(file[i])
      }
    }
  }

  const onOversize = (file: any) => {
    Toast(`图片大小不能超过 ${picMaxSize.value}kb`)
  }

  const upImg = async (file: any) => {
    file.status = 'uploading'
    file.message = '上传中...'
    const formData = new FormData()
    formData.append('file', file.file)
    try {
      const res = await uploadImg(formData as any)
      file.status = 'success'
      file.message = '上传成功'
      videoParams.coverImg = [res.fileName]
    } catch (e) {
      file.status = 'failed'
    } finally {
      uploading.value = false
    }
  }
  const uploadStart = () => {
    uploading.value = true
  }
  const upCancle = () => {
    uploading.value = false
  }
  const fileSuccess = (data: any) => {
    // 此时可以自行将文件上传至服务器
    videoParams.checkSum = data.checkSum
    videoParams.id = data.id
    videoParams.size = data.size
    videoParams.videoUrl = data.videoUrl
    videoParams.playTime = data.playTime
    uploading.value = false
  }

  const sendPost = async () => {
    if (
      !videoParams.title ||
      !videoParams.id ||
      videoParams.coverImg.length == 0 ||
      videoParams.tagTitles.length == 0
    ) {
      Toast.fail('信息不完整，请检查')
      return
    }
    if (!readRuls.value) {
      Toast.fail('请先阅读并勾选发布规则')
      return
    }
    if (!nofree.value) {
      videoParams.price = 0
    }

    const res = await addVideo(videoParams)
    Toast('发布成功')
    emits('success')
  }

  const submitTags = (list: Array<any>) => {
    if (list.length > 0) {
      videoParams.tagTitles = list.map((i: any) => i.tagsTitle)
      curTags.value = list
    }
    tagsShow.value = false
  }

  const back = () => {
    router.back()
  }
</script>

<style lang="less" scoped>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  img {
    display: block;
  }
  button {
    background: none;
    border: none;
  }
  .postPage {
    width: 100%;
    max-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: hidden;
    header {
      width: 100%;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      .back {
        padding: 5px 10px;
        position: absolute;
        left: 10px;
        color: #fff;
      }
      .title {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
    section {
      width: 100%;
      flex: 1;
      padding: 10px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      overflow: auto;
      .mideaBox {
        width: 100%;
        margin-top: 20px;
        text-align: left;
        .title {
          font-family: PingFangSC-Medium;
          font-size: 16px;
          color: #ffffff;
          letter-spacing: 0;
          margin-bottom: 15px;
        }
        .tips {
          opacity: 0.8;
          font-family: PingFangSC-Regular;
          font-size: 10px;
          color: #a4a4b2;
          letter-spacing: 0;
        }
        .addPicBtn {
          width: 116px;
          height: 116px;
          padding: 0;
          font-size: 30px;
          margin-bottom: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #262736;
          color: #fff;
          border-radius: 5px;
        }
      }
      .formItem {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        .msg {
          color: #666;
        }
      }
      .setItem {
        width: 100%;
        margin-top: 20px;
        text-align: left;
        .title {
          margin-bottom: 15px;
          font-family: PingFangSC-Medium;
          font-size: 16px;
          color: #ffffff;
          letter-spacing: 0;
          span {
            font-size: 10px;
          }
        }
        .price {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .input {
          width: 372px;
          height: 41px;
          padding-left: 10px;
          font-size: 14px;
          color: #fff;
          background: rgba(38, 39, 54, 0.6);
          border-radius: 4px;
          border: none;
        }
        .info {
          font-size: 10px;
          color: #aaa;
        }
        .list {
          display: flex;
          flex-wrap: wrap;
          .item {
            height: 30px;
            padding: 0 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 15px;
            background: rgba(66, 55, 101, 0.8);
            font-size: 14px;
            color: #b940ff;
            margin-bottom: 10px;
          }
          .item:not(:first-child) {
            margin-left: 10px;
          }
          .tip {
            background: #b93fff;
            border: none;
            color: #fff;
          }
        }
      }

      .purple {
        color: #b940ff !important;
      }

      .submit {
        // position: absolute;
        // bottom: 30px;
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 30px;
        .ruls {
          display: flex;
          align-items: center;
          color: #b0b0b0;
          margin-bottom: 10px;
          button {
            border: none;
            background: none;
          }
          .btn {
            width: 20px;
            margin-right: 5px;
            img {
              width: 100%;
              display: block;
            }
          }
        }
        .sendPost {
          border: none;
          color: #fff;
          font-size: 18px;
          padding: 10px;
          display: flex;
          img {
            width: 320px;
          }
        }
      }
    }
  }
</style>
