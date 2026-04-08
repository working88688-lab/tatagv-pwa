<!--
 * @Author: wangdazhuang
 * @Date: 2023-02-28 19:33:06
 * @LastEditTime: 2023-09-16 14:26:23
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/setting/index.vue
-->

<template>
  <Page :loading="false" class="view">
    <HeaderTab title="设置">
      <span class="save" @click="submit()">保存</span>
    </HeaderTab>
    <div class="item fff" @click="showActionSheeet = true">
      <div class="l">
        <span class="name">头像</span>
        <div class="avatar">
          <Avatar :src="editForm.logo ? userInfo.imgDomain + editForm.logo : ''" />
        </div>
      </div>
      <img src="/@/assets1/mine/arrow_gray.png" width="10" height="14" class="arrow" />
    </div>
    <div class="item">
      <div class="l">
        <span class="name">昵称</span>
        <input
          type="input"
          maxlength="8"
          v-model="editForm.nickName"
          placeholder="请输入8个字之内的昵称"
          class="input"
        />
      </div>
      <img src="/@/assets1/mine/arrow_gray.png" width="10" height="14" class="arrow" />
    </div>

    <div class="item">
      <div class="l">
        <span class="name">签名</span>
        <input
          type="input"
          maxlength="30"
          v-model="editForm.personSign"
          placeholder="0/30"
          class="input"
        />
      </div>
      <img src="/@/assets1/mine/arrow_gray.png" width="10" height="14" class="arrow" />
    </div>

    <div class="item" @click="item_action(LoginPageEnum.path)">
      <div class="l">
        <span class="name">账号密码</span>
        <span class="right-value">{{ userInfo.account ? userInfo.account : '登录注册' }}</span>
      </div>
      <img src="/@/assets1/mine/arrow_gray.png" width="10" height="14" class="arrow" />
    </div>
    <div class="item" @click="clearCache()">
      <div class="l">
        <span class="name">清理缓存</span>
      </div>
      <img src="/@/assets1/mine/arrow_gray.png" width="10" height="14" class="arrow" />
    </div>

    <Button
      class="ok"
      native-type="submit"
      v-if="userInfo.account"
      @click="item_action(LoginPageEnum.path)"
      >切换账号</Button
    >
  </Page>

  <Popup
    v-model:show="showActionSheeet"
    position="bottom"
    :round="true"
    :style="{ height: '190px', overflow: 'hidden', background: '#151515' }"
    teleport="#app"
  >
    <div class="sheet_view">
      <div class="item" @click="toSysytemAvatarPage()">
        <div class="text">从系统获取图片</div>
      </div>
      <div class="item">
        <div class="text">从手机相册获取</div>
        <Uploader class="imgUp" v-model="imgList" :deletable="false" :after-read="afterRead" />
      </div>
      <div class="line"></div>
      <div class="cancel" @click="showActionSheeet = false">取消</div>
    </div>
  </Popup>

  <Popup
    v-model:show="showSystemAvatarPop"
    position="right"
    :style="{ width: '100%', height: '100%', overflow: 'hidden' }"
    teleport="#app"
  >
    <AvatarList
      :paramters="editForm"
      v-if="showSystemAvatarPop"
      @close="showSystemAvatarPop = false"
      @set-avatar="setSystemAvatar"
    />
  </Popup>
</template>

<script lang="ts">
  import { SettingPageEnum, LoginPageEnum } from '/@/enums/pageEnum'
  import { userEdit } from '/@/apiFetchHooks/sys/account'
  export default {
    name: SettingPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import Page from '/@/layouts/page'
  import { HeaderTab } from '/@/components/HeaderTab'
  import { useRouter } from 'vue-router'
  import { Toast, Popup, Uploader } from 'vant'
  import { computed, reactive, ref } from 'vue'
  import { appStore } from '/@/store/modules/app'
  import { Avatar } from '/@/components/Avatar'
  import { uploadImg } from '/@/apiFetchHooks/sys/uploader'
  import AvatarList from './coms/avatarList.vue'
  import type { EditUser } from '/@/models/sys/userModel'
  // @ts-ignore
  import yuxStorage from 'yux-storage'
  const showActionSheeet = ref(false)
  const showSystemAvatarPop = ref(false)
  const imgList = ref<any>([])
  const router = useRouter()
  const userInfo = computed(() => appStore.getUserInfoState)
  const editForm = reactive<EditUser>({
    nickName: userInfo.value.nickName,
    personSign: userInfo.value.personSign || '',
    logo: userInfo.value.logo,
  })

  const setSystemAvatar = (value: any) => {
    editForm.logo = value as string
    showSystemAvatarPop.value = false
  }

  const afterRead = async (file: any) => {
    imgList.value = [file]
    file.status = 'uploading'
    file.message = '上传中...'
    Toast.loading({
      message: '...',
      forbidClick: true,
    })
    const formData = new FormData()
    formData.append('file', file.file)
    try {
      const res = await uploadImg(formData as any)
      file.status = 'success'
      file.message = '上传成功'
      Toast.clear()
      showActionSheeet.value = false
      editForm.logo = res.fileName
    } catch (e) {
      Toast.clear()
      showActionSheeet.value = false
      file.status = 'failed'
    }
  }

  function toSysytemAvatarPage() {
    showActionSheeet.value = false
    showSystemAvatarPop.value = true
  }

  function clearCache() {
    yuxStorage.clear()
    Toast.success('清除成功!')
  }

  function item_action(path: string) {
    const change = path.includes('?change=1')
    if (change) {
      router.push({ path: '/bindMobile', query: { change: 1 } })
      return
    }
    router.push({ path: path })
  }

  const submit = async () => {
    const res = await userEdit(editForm)
    appStore.updateUserBaseInfo()
    Toast.success('修改成功')
    router.back()
  }
</script>

<style lang="less" scoped>
  .view {
    .save {
      position: absolute;
      right: 5%;
      color: white;
      top: 12px;
    }

    // .item {
    //     width: 94%;
    //     margin: 0 auto;
    //     height: 55px;
    //     display: flex;
    //     justify-content: space-between;
    //     align-items: center;
    //     position: relative;

    //     .name {
    //         font-size: 15px;
    //         color: white;
    //         letter-spacing: 0;
    //         text-align: left;
    //         font-weight: medium;
    //     }

    //     .value {
    //         position: absolute;
    //         top: 16px;
    //         right: 32px;
    //         text-align: right;
    //         font-size: 15px;
    //         color: #939393;
    //         letter-spacing: 0;
    //     }
    // }

    .item {
      width: 93%;
      height: 40px;
      margin: 0 auto;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .l {
        flex: 1;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        span {
          display: block;
          text-align: left;
        }

        .name {
          font-size: 14px;
          color: white;
        }

        .input {
          background: none;
          border: none;
          outline: none;
          color: white;
          text-align: right;
        }

        .right-value {
          text-align: right;
          font-size: 14px;
          color: white;
        }

        .avatar {
          width: 40px;
          height: 40px;
        }
      }

      .arrow {
        margin-left: 12px;
      }
    }

    .fff {
      margin-top: 25px;
    }
  }

  .ok {
    position: fixed;
    width: 90%;
    left: 5%;
    bottom: 5vh;
    height: 46px;
    font-size: 18px;
    color: white;
    background: linear-gradient(to right, rgb(189, 101, 226), rgb(133, 3, 189));
    border-radius: 23px;
    line-height: 46px;
    border: none;
  }

  .sheet_view {
    width: 100%;
    height: 100%;
    padding-top: 15px;

    .item {
      width: 100vw;
      height: 45px;
      line-height: 55px;
      font-size: 17px;
      color: white;
      font-weight: 600;
      position: relative;

      .text {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
      }

      .imgUp {
        width: 100%;
        height: 100%;
        position: absolute;
        opacity: 0;

        :deep(.van-uploader__wrapper) {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;

          .van-uploader__preview {
            width: 100%;
            height: 100%;
            position: absolute;
            margin: 0;

            .van-uploader__preview-image {
              width: 100%;
              height: 100%;
            }
          }

          .van-uploader__upload {
            width: 100%;
            height: 100%;
            border-radius: 4vw;
            opacity: 0;
            margin: 0;
          }
        }
      }
    }

    .line {
      margin-top: 15px;
      width: 100vw;
      height: 1px;
      background-color: #2c2c2f;
    }

    .cancel {
      font-size: 17px;
      color: white;
      font-weight: 600;
      margin-top: 15px;
    }
  }
</style>
