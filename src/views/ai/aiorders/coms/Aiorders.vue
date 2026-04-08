<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2024-03-21 17:14:40
 * @Description: 
-->
<template>
  <div class="btns">
    <div
      class="btn"
      v-for="item in btns"
      :class="{ btn_s: initialStatus === item.raw }"
      @click="selected_action(item.raw)"
    >
      {{ item.title }}</div
    >
    <span class="blank" :style="{ flex: '1' }"></span>
    <span
      class="delete"
      v-if="initialStatus === 'error' && config.dataList.value.length"
      @click="showdeleteToast = true"
    >
      删除
    </span>
  </div>

  <PullRefreshList :config="config">
    <div class="listddd">
      <ul>
        <template v-for="(item, i) in config.dataList.value" :key="item.stencilId">
          <li v-if="i % 2 == 0" class="stencilItem" @click="item_action(item, i)">
            <lazy-component class="cover" :id="`${item.id}`">
              <NoCacheImg :src="imgsrc(item)" width="" />
              <div class="info" v-if="item.status !== 'success'">{{ statusTxt(item) }}</div>
              <div class="item_btns" v-else>
                <div class="save item_btn" v-if="item.type != 3" @click.stop="save_action(item)"
                  >保存</div
                >
                <div class="share item_btn" @click.stop="show_delete_single_action(item)">
                  销毁</div
                >
                <div class="report item_btn" @click.stop="show_single_report_action(item)">
                  {{ btntitle(item) }}</div
                >
              </div>
              <div class="making" v-if="item.appeal === 6">人工制作中 48小时制作完成</div>
              <div class="making" v-if="item.appeal === 5"
                >亲～您的去衣没有问题 无需重做喔💋💋💋</div
              >
            </lazy-component>
            <div class="name">{{ item.stencilName }}</div>
          </li>
        </template>
      </ul>
      <ul>
        <template v-for="(item, i) in config.dataList.value" :key="item.stencilId">
          <li v-if="i % 2 == 1" class="stencilItem" @click="item_action(item, i)">
            <lazy-component class="cover" :id="`${item.id}`">
              <NoCacheImg :src="imgsrc(item)" width="" />
              <div class="info" v-if="item.status !== 'success'">{{ statusTxt(item) }}</div>
              <div class="item_btns" v-else>
                <div class="save item_btn" v-if="item.type != 3" @click.stop="save_action(item)"
                  >保存</div
                >
                <div class="share item_btn" @click.stop="show_delete_single_action(item)">
                  销毁</div
                >
                <div class="report item_btn" @click.stop="show_single_report_action(item)">
                  {{ btntitle(item) }}</div
                >
              </div>
              <div class="making" v-if="item.appeal === 6">人工制作中 48小时制作完成</div>
              <div class="making" v-if="item.appeal === 5"
                >亲～您的去衣没有问题 无需重做喔💋💋💋</div
              >
            </lazy-component>
            <div class="name">{{ item.stencilName }}</div>
          </li>
        </template>
      </ul>
    </div>
  </PullRefreshList>

  <Popup
    v-model:show="showdeleteToast"
    position="center"
    teleport="#app"
    :style="{
      width: '100%',
      height: '300px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'none',
    }"
  >
    <div class="ccccc">
      <span class="content">确定要删除全部记录</span>
      <span class="desc">彻底删除无法找回</span>
      <div class="delete_btns">
        <div class="btn" @click="showdeleteToast = false">取消</div>
        <div class="confirm" @click="delete_action">确定</div>
      </div>
    </div>
  </Popup>

  <Popup
    v-model:show="showsingledeleteToast"
    position="center"
    teleport="#app"
    :style="{
      width: '100%',
      height: '300px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'none',
    }"
  >
    <div class="ccccc">
      <span class="content">确定要删除该条记录？</span>
      <span class="desc">彻底删除无法找回</span>
      <div class="delete_btns">
        <div class="btn" @click="showsingledeleteToast = false">取消</div>
        <div class="confirm" @click="delete_single_ation()">确定</div>
      </div>
    </div>
  </Popup>

  <Popup
    v-model:show="showcomplaintToast"
    position="center"
    teleport="#app"
    :style="{
      width: '100%',
      height: '300px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'none',
    }"
  >
    <div class="ccccc complaint">
      <span class="content"
        >{{
          selectedItem!.appeal === 3 && selectedItem!.appealNum > 0
            ? '提交人工审核后,如需重做,\n会在48小时内制作完成'
            : '是否要进行人工申诉重新制作'
        }}
      </span>
      <div class="delete_btns">
        <div class="btn" @click="showcomplaintToast = false">取消</div>
        <div class="confirm" @click="report_single_action()">确定</div>
      </div>
    </div>
  </Popup>

  <Popup
    v-model:show="previewShow"
    teleport="body"
    :style="{ width: '100%', height: '100%', background: 'rgba(0,0,0,.5)' }"
  >
    <PreviewSwiper
      v-if="previewShow"
      :data="(srcs as any)"
      :index="curIndex"
      @close="previewShow = false"
      :show-save="true"
    />
  </Popup>
</template>

<script lang="ts">
  export default {
    name: 'Aiorders',
  }
</script>

<script lang="ts" setup>
  import { ref, watch } from 'vue'
  import { AIMp4playerPageEnum } from '/@/enums/aiPageEnum'
  import {
    AIOrderType,
    aiordersRequest,
    deleteAiorders,
    deleteOrder,
    complaintOrder,
  } from '/@/apiFetchHooks/ai'
  import { Popup, Toast } from 'vant'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import { useRouter } from 'vue-router'
  import { appStore } from '/@/store/modules/app'
  import PreviewSwiper from '/@/components/DynamicCell/src/PreviewSwiper.vue'
  import { reactive } from 'vue'
  const previewShow = ref(false)
  const curIndex = ref(0)
  const initialStatus = ref('success')

  function selected_action(v: string) {
    if (v === initialStatus.value) {
      return
    }
    initialStatus.value = v
    fetchParams.status = initialStatus.value as 'received' | 'success' | 'error'
    config.refresh()
  }
  const btns = ref<any>([
    {
      title: '成功',
      raw: 'success',
    },
    {
      title: '处理中',
      raw: 'received',
    },
    {
      title: '失败',
      raw: 'error',
    },
  ])
  /**是否申诉：0-未申诉,1-申诉,2-重绘中,3-重绘完成,4-重绘失败,5-驳回 6-转人工处理 7-人工完成*/
  const report_titles = reactive({
    0: '申诉',
    1: '已申诉',
    2: '重绘中',
    3: '重绘完成',
    4: '重绘失败',
    5: '驳回',
    6: '转人工处理',
    7: '人工完成',
  })
  const props = defineProps<{
    /**1:去衣；2:图片换脸；3:视频换脸,4-自定义换脸 */
    type: 1 | 2 | 3 | 4
  }>()

  const router = useRouter()
  const { fetchParams, ...config } = aiordersRequest({
    type: props.type,
    /**  status: 'received' | 'success' | 'error' */
    status: 'success',
  })
  config.run()

  /**删除 */
  function show_delete_single_action(item: AIOrderType) {
    if (item.appeal === 2 || item.appeal === 6) {
      return
    }
    selectedItem.value = item
    showsingledeleteToast.value = true
  }

  async function delete_single_ation() {
    if (!selectedItem.value?.tradeNo) {
      return
    }

    Toast.loading({
      message: '...',
      forbidClick: true,
    })

    const resp = await deleteOrder({ tradeNo: selectedItem.value.tradeNo })
    if (resp === undefined) {
      Toast.clear()
      Toast.success('销毁成功!')
      config.reload()
    }
  }

  function btntitle(item: AIOrderType) {
    if (item.appeal === 3 && item.appealNum > 0) {
      return '人工'
    }
    return report_titles[item.appeal]
  }

  function show_single_report_action(item: AIOrderType) {
    if ((item.appeal === 3 && item.appealNum > 0) || item.appeal === 0) {
      selectedItem.value = item
      showcomplaintToast.value = true
    } else {
      Toast(report_titles[item.appeal])
    }
  }
  async function report_single_action() {
    if (!selectedItem.value?.tradeNo) {
      return
    }
    Toast.loading({
      message: '...',
      forbidClick: true,
    })

    const resp = await complaintOrder({ tradeNo: selectedItem.value.tradeNo })
    if (resp === undefined) {
      Toast.clear()
      Toast.success('申诉成功!')
      showcomplaintToast.value = false
      config.reload()
    }
  }

  const showdeleteToast = ref(false)
  const showsingledeleteToast = ref(false)
  const showcomplaintToast = ref(false)
  const selectedItem = ref<AIOrderType>()

  async function delete_action() {
    showdeleteToast.value = false
    Toast.loading({
      message: '删除中...',
      forbidClick: true,
    })

    const resp = await deleteAiorders({ type: props.type, status: 'error' })
    if (resp === undefined) {
      Toast.clear()
      Toast.success('删除成功')
      config.refresh()
    }
  }

  function item_action(item: AIOrderType, index: number) {
    if (item.status !== 'success') {
      return
    }
    if (item.type === 3) {
      jump2Video(item)
    } else {
      //预览
      preview_action(index)
    }
  }
  const preview_action = async (index: number) => {
    curIndex.value = index
    previewShow.value = true
  }

  function save_action(item: AIOrderType) {
    if (item.status !== 'success') {
      return
    }
    if (item.type === 3) {
      jump2Video(item)
    } else {
      //保存
      save_img_action(item.id)
    }
  }
  function jump2Video(item: AIOrderType) {
    //保存图片或者查看AI视频
    if (item.type === 3 && item.status === 'success') {
      //ai视频查看
      if (
        item.fileNames &&
        item.fileNames.length &&
        item.fileNames[0] &&
        config.data.value?.domain
      ) {
        // const mp4url = 'https://rnaexw.mxkjgc.xyz/' + item.fileNames[0]
        const domain = config.data.value.domain
        let t = ''
        if (domain.charAt(domain.length - 1) !== '/') {
          t = '/'
        }
        const mp4url = domain + t + item.fileNames[0]
        console.log(mp4url)
        appStore.commitCurrentAIPlayPath(mp4url)
        router.push({
          path: `${AIMp4playerPageEnum.path}`,
        })
      }
    }
  }

  const save_img_action = (id: string) => {
    const cover: any = document?.getElementById(id)?.firstChild?.firstChild
    const src = cover?.getAttribute('data-src')
    downloadFileByBase64(src, new Date().getTime())
  }
  function dataURLtoBlob(dataurl: any) {
    let arr = dataurl.split(','),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n)
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n)
    }
    return new Blob([u8arr], { type: mime })
  }

  function downloadFile(url: any, name: any) {
    var a = document.createElement('a')
    a.setAttribute('href', url)
    a.setAttribute('download', name)
    a.setAttribute('target', '_blank')
    let clickEvent = document.createEvent('MouseEvents')
    clickEvent.initEvent('click', true, true)
    a.dispatchEvent(clickEvent)
  }

  function downloadFileByBase64(base64: any, name: any) {
    var myBlob = dataURLtoBlob(base64)
    var myUrl = URL.createObjectURL(myBlob)
    downloadFile(myUrl, name)
  }

  function statusTxt(item: AIOrderType) {
    switch (item.status) {
      case 'success':
        return props.type === 3 ? '' : '保存图片'
      case 'received':
        return '火速制作中'
      case 'error':
        return '生成失败'
      default:
        return ''
    }
  }

  function imgsrc(item: AIOrderType) {
    if (item.status !== 'success') {
      //未成功
      return item.originalImg
    } else {
      //成功
      if (item.type === 3) {
        //视频
        return item.originalImg
      } else {
        //非视频
        return item.fileNames && item.fileNames.length
          ? appStore.getBaseImageDomain + item.fileNames[0]
          : item.originalImg
      }
    }
  }

  const srcs = ref<any[]>()
  watch(
    () => config.dataList.value.length,
    (v) => {
      if (v) {
        srcs.value = config.dataList.value.map((item) => imgsrc(item))
      } else {
        srcs.value = []
      }
    },
    {
      // deep: true,
    }
  )
</script>

<style lang="less" scoped>
  .btns {
    width: 345px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    .btn {
      font-size: 12px;
      width: 40px;
      margin-right: 10px;
      color: #7b808e;
    }
    .btn_s {
      font-weight: 500;
      color: #fff;
      position: relative;
      &::after {
        content: '';
        position: absolute;
        width: 10px;
        height: 3px;
        background-color: #7c40ff;
        transform: translate(-50%, 0);
        bottom: -5px;
        left: 50%;
      }
    }
    .delete {
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }
  }
  .listddd {
    width: 94%;
    margin: 10px auto 0;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 7px;
    ul {
      width: 100%;
      .stencilItem {
        width: 100%;
        margin-bottom: 7px;
        .cover {
          width: 100%;
          min-height: 50px;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          .info {
            background-color: rgba(0, 0, 0, 0.6);
            position: absolute;
            z-index: 1000;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 26px;
            line-height: 26px;
            font-size: 13px;
            color: white;
          }

          .item_btns {
            position: absolute;
            z-index: 1000;
            bottom: 15px;
            left: 3%;
            width: 94%;
            height: 24px;
            display: flex;
            justify-content: space-evenly;
            .item_btn {
              height: 24px;
              padding: 0 10px;
              border-radius: 12px;
              line-height: 24px;
              background-color: rgba(0, 0, 0, 0.7);
              font-size: 10px;
              color: rgba(255, 255, 255, 0.8);
            }
          }
          .making {
            border-radius: 8px;
            box-shadow: 0 3px 5px 0 rgba(69, 69, 69, 0.05);
            border: solid 1px rgba(255, 255, 255, 0.31);
            background-color: rgba(0, 0, 0, 0.6);
            width: 105px;
            min-height: 38px;
            padding: 5px 9px;
            position: absolute;
            left: calc(50% - 55px);
            top: calc(50% - 20px);
            font-size: 12px;
            text-align: center;
            color: rgba(255, 255, 255, 0.8);
          }
        }
        .name {
          width: 100%;
          font-size: 13px;
          letter-spacing: 0.41px;
          color: #333;
          margin-top: 6px;
          text-align: left;
        }
      }
    }
  }

  .ccccc {
    width: 290px;
    height: 190px;
    border-radius: 12px;
    background-color: white;
    margin-bottom: 50px;
    color: #333;
    span {
      display: block;
      text-align: center;
    }

    .content {
      font-size: 18px;
      font-weight: medium;
      padding-top: 35px;
      white-space: pre-wrap;
    }
    .desc {
      opacity: 0.7;
      font-family: PingFangSC;
      font-size: 15px;
      font-weight: 500;
      color: #333;
      padding-top: 10px;
    }

    .delete_btns {
      margin: 32px auto 0;
      width: 255px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      div {
        width: 120px;
        height: 40px;
        border-radius: 20px;
        line-height: 40px;
        font-size: 15px;
        text-align: center;
      }
      .btn {
        color: #9b9b9b;
        background-color: #f2f2f2;
      }
      .confirm {
        color: white;
        background-color: #7c40ff;
      }
    }
  }
  .complaint {
    height: 160px;
  }
</style>
