<!--
 * @Author: lichunfeng
 * @Date: 2021-09-27 19:04:48
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-23 09:48:18
 * @Description: 
-->
<template>
  <Page :loading="false" class="main">
    <header>
      <button class="back" @click="back">
        <Icon name="arrow-left" size="25" />
        <!-- <span>返回</span> -->
      </button>
    </header>
    <section>
      <h2>{{ actionText }}手机号</h2>
      <Form ref="loginForm" class="loginBox" :show-error-message="false" :show-error="true" @submit="handleLogin">
        <div class="phone">
          <Button class="code" native-type="button" @click="showArea">{{ loginCode }}</Button>
          <Field class="mobile" type="tel" v-model="loginData.mobile" placeholder="手机号码" maxlength="11"
            :rules="[{ required: true, message: '请填写手机号码' }]" />
        </div>
        <div class="codeNo">
          <Field class="code" type="digit" v-model="loginData.captcha" placeholder="输入手机验证码" :border="false"
            :rules="[{ required: true, message: '请填写验证码' }]" />
          <Button native-type="button" class="getCode" :class="{ red: codeText != '获取验证码' }"
            :disabled="codeText != '获取验证码' || disabled" @click.stop="getCode()">{{ codeText }}</Button>
        </div>
        <Button class="onLogin" native-type="submit">{{ actionText }}手机</Button>
      </Form>
    </section>
  </Page>
  <Popup v-model:show="showAreaCode" position="bottom" :style="{ height: '46%', overflow: 'hidden' }">
    <Search placeholder="请输入国家码" v-model="defaultCode" @update:model-value="upCode" />
    <Picker title="国家码" :columns="codeListData" :default-index="defaultIndex" @confirm="onConfirm" @cancel="onCancel" />
  </Popup>
</template>

<script lang="ts">
import { BindMobilePageEnum } from '/@/enums/pageEnum'
export default {
  name: BindMobilePageEnum.name,
}
</script>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue'
import { Form, Field, Button, Popup, Picker, Search, Toast, Icon } from 'vant'
import Page from '/@/layouts/page'
import codeList from './areaCode'
import { bindMobile, reqGet, phoneLogin } from '/@/apiFetchHooks/account/index'
import { appStore } from '/@/store/modules/app'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const registed = ref(true)
const showAreaCode = ref(false)
const sowVerify = ref(false)
const loginCode = ref('+86')
const mobile = ref('')
const codeText = ref('获取验证码')
const disabled = ref(false)
const isChange = computed(() => (route.query.change ? true : false))
const actionText = computed(() => (isChange.value ? '切换' : '绑定'))
const timer = ref<any>(null)
const defaultIndex = ref(38)
const defaultCode = ref('')
const captchaType = ref('')
const codeListData = computed(() => codeList())
const deviceId = computed(() => appStore.getDeviceId)

const onConfirm = (value: String, index: Number) => {
  loginCode.value = value.split('（')[1].split('）')[0]
  showAreaCode.value = false
}

const back = () => {
  // router.push('/')
  router.back()
}

const onCancel = () => {
  showAreaCode.value = false
}

const upCode = (val: string) => {
  let str = codeListData.value.find((i) => i.indexOf(val) != -1)
  defaultIndex.value = codeListData.value.indexOf(str as any)
}

const loginData = reactive({
  mobile: '',
  captcha: '',
})

const showArea = () => {
  showAreaCode.value = true
}
const getCode = async () => {
  if (!loginData.mobile) {
    Toast.fail('手机号不能为空')
    return
  }
  disabled.value = true
  setTimeout(() => {
    disabled.value = false
  }, 2000)
  let params = {
    captcha: loginData.captcha,
    mobile: loginCode.value + loginData.mobile,
  }
  const res = await reqGet(params)
  coundown()

  Toast.success('已发送')
}
const closeVerify = () => {
  sowVerify.value = false
}
const coundown = () => {
  let count = 60
  codeText.value = '已发送' + count
  clearInterval(timer.value)
  timer.value = setInterval(() => {
    if (count > 0) {
      count--
      codeText.value = '已发送' + count
    } else {
      codeText.value = '获取验证码'
      clearInterval(timer.value)
    }
  }, 1000)
}

const handleLogin = async () => {
  let params = {
    captcha: loginData.captcha,
    mobile: loginCode.value + loginData.mobile,
    deviceId: isChange.value ? deviceId.value : undefined,
  }
  const action = isChange.value ? phoneLogin : bindMobile
  let res = await action(params)
  Toast.success('操作成功！')
  if (isChange.value) {
    appStore.commitUserInfoState(res)
    appStore.commitTokenState(res.token)
  } else {
    appStore.updateUserBaseInfo()
  }

  router.push({
    path: '/',
  })
  // router.back()
}
</script>

<style lang="less" scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

input,
button {
  font-size: 16px;
  background: none;
  border: none;
  outline: none;
}

.main {
  width: 100%;
  height: 100vh;
  background: url('/@/assets1/mine/login_bg.jpg') no-repeat;
  background-size: 100% 100%;
  display: flex;
  flex-direction: column;
  align-items: center;

  header {
    width: 100%;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    .back {
      color: #fff;
      position: absolute;
      left: 10px;
    }
  }

  section {
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-bottom: 90px;

    h2 {
      width: 85%;
      font-family: PingFangSC-Medium;
      font-size: 30px;
      color: #ffffff;
      text-align: left;
    }

    .loginBox {
      position: relative;
      display: flex;
      width: 100%;
      flex-direction: column;
      align-items: center;
      padding-top: 50px;

      .phone,
      .codeNo {
        display: flex;
        width: 85%;
        align-items: center;
        margin-bottom: 50px;
        overflow: hidden;
        background: rgba(0, 0, 0, 0.46);
        height: 54px;
        border-radius: 27px;
      }

      .phone {
        padding: 0 20px;

        .code {
          width: 20%;
          height: 22px;
          color: #fff;
          border-right: 1px solid #eee;
        }

        .mobile {
          padding: 10px;
          flex: 1;
          color: #fff;
          background: none;

          :deep(input) {
            font-size: 16px;
            color: #fff;
          }
        }
      }

      .codeNo {
        display: flex;
        align-items: center;
        padding: 0 20px;

        .code {
          padding: 10px;
          flex: 1;
          background: none;

          :deep(input) {
            font-size: 16px;
            color: #fff;
          }
        }

        .getCode {
          width: 97px;
          height: 32px;
          background-color: rgba(255, 255, 255, 0.8);
          border-radius: 17px;
        }

        .red {
          color: red;
        }
      }

      .onLogin {
        width: 85%;
        height: 46px;
        font-size: 18px;
        font-weight: 500;
        color: white;
        border-radius: 23px;
        background: linear-gradient(to right, rgb(189, 101, 226), rgb(133, 3, 189));
        line-height: 46px;
      }
    }
  }
}
</style>
