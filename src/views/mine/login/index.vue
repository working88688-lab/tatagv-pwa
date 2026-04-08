<!--
 * @Author: lichunfeng
 * @Date: 2021-09-27 19:04:48
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-09-21 14:53:28
 * @Description: 
-->
<template>
  <div class="view">
    <Sticky>
      <header>
        <button class="button" @click="router.back()">
          <Icon name="arrow-left" color="#fff" size="25" />
        </button>
        <span>账号密码</span>
      </header>
    </Sticky>
    <main class="main">
      <Form ref="loginForm" class="loginBox" :show-error-message="true" :show-error="true">
        <div class="title">账号</div>
        <div class="acc-container">
          <Field
            class="acc"
            type="text"
            v-model="loginData.account"
            placeholder="输入6-12位的用户名(数字、字母或二者组合)"
            maxlength="12"
            :rules="[
              {
                required: true,
                message: '输入6-12位的用户名(数字、字母或二者组合)',
                trigger: 'onBlur',
              },
            ]"
          />
        </div>
        <div class="title">密码</div>
        <div class="acc-container">
          <Field
            class="pass"
            type="password"
            v-model="loginData.password"
            placeholder="输入6-20位的密码"
            :border="false"
            maxlength="20"
            :rules="[
              {
                required: true,
                message: '输入6-20位的密码',
                trigger: 'onBlur',
              },
            ]"
          />
        </div>
        <div class="onLogin" v-if="userInfo.account" @click="handleLogin(false)">切换账号</div>
        <div class="onLogin-container" v-else>
          <div class="item register" @click="handleLogin(true)">注册</div>
          <div class="item" @click="handleLogin(false)">登录</div>
        </div>
        <div class="tip">
          {{ '温馨提示:' }} <br />
          <span>1:请务必记住自己的账号密码</span>
          <span>2:不提供密码修改功能</span>
          <span>3:不提供密码找回功能</span>
        </div>
      </Form>
    </main>
  </div>
</template>

<script lang="ts">
  import { LoginPageEnum, MinePageEnum } from '/@/enums/pageEnum'
  import { createLocalStorage } from '/@/utils/cache'
  import { createDeviceId } from '/@/utils/uuid'
  export default {
    name: LoginPageEnum.name,
  }
</script>

<script lang="ts" setup>
  import { reactive, computed } from 'vue'
  import { Form, Field, Toast, Button, FieldRule, Sticky, Icon } from 'vant'
  import { accountLogin, accountRegister } from '/@/apiFetchHooks/sys/account'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'
  const userInfo = computed(() => appStore.getUserInfoState)

  const router = useRouter()
  const loginData = reactive({
    account: '',
    password: '',
  })
  const deviceId = computed(() => appStore.getDeviceId)

  const handleLogin = async (isRegister?: boolean) => {
    const accTip = '请输入6-12位正确格式的用户名(数字、字母或二者组合)!'
    if (loginData.account.length < 6 || loginData.account.length > 12) {
      Toast.fail(accTip)
      return
    }
    const reg = /^[a-zA-Z0-9]{6,12}$/
    if (!reg.test(loginData.account)) {
      Toast.fail(accTip)
      return
    }

    const passTip = '请输入6-20位的密码!'

    if (loginData.password.length < 6 || loginData.password.length > 20) {
      Toast.fail(passTip)
      return
    }

    const LS = createLocalStorage()
    const UUID_CACHE = 'U__U__I__D__CACHE__'
    const uuid = LS.get(UUID_CACHE, createDeviceId())

    let params = {
      account: loginData.account,
      password: loginData.password,
      deviceId: uuid,
    }
    const action = isRegister ? accountRegister : accountLogin
    let res = await action(params)
    if (res && res.userId && res.token) {
      Toast.success('操作成功！')
      appStore.commitUserInfoState(res)
      appStore.commitTokenState(res.token)
      router.push({
        path: MinePageEnum.path,
      })
    }
  }
</script>

<style lang="less" scoped>
  .view {
    width: 100vw;
    height: 100vh;
    background: url('/@/assets1/mine/login_bg.jpg') no-repeat;
    background-size: 100% 100%;
    header {
      width: 100vw;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      position: relative;

      span {
        font-size: 17px;
      }

      .button {
        color: white;
        outline: none;
        display: flex;
        align-items: center;
        position: absolute;
        left: 5px;
        background: none;
        border: none;
      }
      .mobile {
        position: absolute;
        top: 15px;
        right: 12px;
        font-size: 14px;
        font-weight: bold;
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }
  .main {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 20px;
    width: 100%;
    height: calc(100vh - 70px);
    .icon {
      width: 258px;
      height: 117px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .loginBox {
      flex: 1;
      width: 94%;
      padding-top: 90px;
      display: flex;
      flex-direction: column;
      position: relative;
      .title {
        text-align: left;
        font-size: 16px;
        font-weight: medium;
        color: white;
        margin-bottom: 10px;
      }
      .acc-container {
        width: 100%;
        height: 48px;
        background-color: rgba(255, 255, 255, 0.1);
        border-radius: 24px;
        margin-bottom: 25px;
        .acc {
          background: none;
          padding-left: 10px;
          :deep(input) {
            font-size: 16px;
            color: white;
          }
        }
        .pass {
          background: none;
          padding-left: 10px;
          :deep(input) {
            font-size: 16px;
            color: white;
          }
        }
      }
      .onLogin {
        font-size: 16px;
        color: white;
        line-height: 44px;
        width: 100%;
        margin-top: 40px;
        height: 44px;
        border-radius: 22px;
        background: linear-gradient(to right, rgb(189, 101, 226), rgb(133, 3, 189));
      }
      .onLogin-container {
        font-size: 16px;
        line-height: 44px;
        width: 100%;
        margin-top: 40px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .item {
          background: linear-gradient(to right, rgb(189, 101, 226), rgb(133, 3, 189));
          color: white;
          height: 44px;
          width: 48%;
          line-height: 44px;
          border-radius: 22px;
          overflow: hidden;
        }
        .register {
          background: none;
          border: 1px solid rgb(133, 3, 189);
          color: rgb(133, 3, 189);
        }
      }
      .tip {
        margin-top: 15px;
        width: 100%;
        text-align: left;
        color: #efefef;
        font-size: 13px;
        span {
          display: block;
          margin-top: 5px;
        }
      }
    }
  }
</style>
