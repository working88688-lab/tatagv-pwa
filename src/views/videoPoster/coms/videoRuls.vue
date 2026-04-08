<!--
 * @Author: lichunfeng
 * @Date: 2021-10-25 20:52:51
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-03-03 14:45:42
 * @Description: 
-->
<template>
  <div class="page">
    <header>
      <button class="back" @click="back" :style="{ fontSize: size16 }">
        <Icon name="arrow-left" />
        <!-- <span>返回</span> -->
      </button>
      <p class="title" :style="{ fontSize: size18 }">上传须知</p>
    </header>
    <section>
      <div class="msg"
        >1，【影片应当清晰无水印、无广告、无音频广告】有音频广告、水印、网址等联系方式的一律拒绝；（可有工作室＋产品水印）</div
      >
      <div class="msg"
        >2．视频内容画面应达到清晰或高清方可收费，清晰度低与模糊的选择收费一律改为免费或下架该视频；</div
      >
      <div class="msg">
        <div>3．上传影片应当标题与内容相符合，不符合管理员可视情况修改、拒绝如收费可改为免费；</div>
      </div>
      <div class="msg">
        <div
          >4．上传影片应当一视频一标题，大量重复影片标题将会被拒绝。连载标题可统一，要区分片段标号；</div
        >
      </div>
      <div class="msg">
        <div
          >5．上传视频质量、内容、时长应尽量考虑到性价比。视频低于一分钟，视频画面清晰，内容精彩。大于5元的影片需是精品影片否则一律免费；</div
        >
      </div>
      <div class="msg">
        <div
          >6．付费视频上传与免费视频上传比率控制在6(免费)：4（收费）使用大量免费视频引流，少数精品收费的方式；</div
        >
      </div>
      <div class="msg">
        <div
          >7．虚高定价视频如画面模糊、时长过低视频收费的用户一律拒绝或改为免费，超过5次以上取消创作者身份；</div
        >
      </div>
      <div class="msg">
        <div>8．视频上传分类错误直接拒绝或下架该视频理由不符合平台要求；</div>
      </div>
      <div class="msg">
        <div
          >9．平台禁止（暴力、血腥、幼童、强奸、迷奸）等违反国际法内容视频，动漫不受任何限制，新上传审核内容一经发现直接删除，如恶意大量上传取消认证或封号处理；</div
        >
      </div>
      <div class="msg">
        <div>10．多次胡乱设置标题、标签、价格的视频，下架所有视频直接封号；</div>
      </div>
      <div class="msg">
        <div>11．恶意上传，多次上传同一部视频，直接封号；</div>
      </div>
      <div class="msg">
        <div
          >12．用户账号（包括昵称、头像、简介、公告、评论、粉丝团公告等）严禁带有广告等其他联系方式，以及粉丝团票价严重设置不合理，发现直接封号处理；</div
        >
      </div>
      <div class="msg">
        <div
          >13. 上传影片需与专题内容符合，不符合管理员有权下架影片，超过5次以上取消创作者身份；</div
        >
      </div>
      <div class="msg">
        <div
          >14.
          注册账号需选好专题，发布内容需按照注册时选择专题内容上传。如未按专题上传内容，视频下架处理（取消认证资格，严重者封号处理；</div
        >
      </div>
      <div class="msg">
        <div
          >15.
          发布系列内容，超过3部（上、中、下或1、2、3，视频下架处理，严重霸屏者（取消认证资格）封号处理；</div
        >
      </div>
    </section>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'VideoRuls',
  }
</script>

<script lang="ts" setup>
  import { ref, reactive, computed } from 'vue'
  import { Icon } from 'vant'
  import { useAdaptPx } from '/@/hooks/web/useComputedStyle'

  const emits = defineEmits<{
    (event: 'back'): void
  }>()

  const size10 = computed(() => useAdaptPx(10))
  const size16 = computed(() => useAdaptPx(16))
  const size18 = computed(() => useAdaptPx(18))
  const size25 = computed(() => useAdaptPx(25))

  const back = () => {
    emits('back')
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
  .page {
    width: 100%;
    height: 100%;
    padding: 10px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    overflow: auto;
    background-color: #14151d;

    header {
      width: 100%;
      height: 50px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      flex-shrink: 0;
      .back {
        padding: 5px 10px;
        position: absolute;
        left: 10px;
        color: #fff;
      }
      .title {
        font-family: PingFangSC-Medium;
        color: #fff;
      }
    }
    section {
      padding: 0 16px;
      .title,
      .msg {
        margin-top: 15px;
        line-height: 21px;
      }
      .title {
        font-family: PingFangSC-Medium;
        font-size: 16px;
        color: #d2d2d2;
      }
      .msg {
        font-family: PingFangSC-Regular;
        font-size: 13px;
        color: #d2d2d2;
      }
    }
  }
</style>
