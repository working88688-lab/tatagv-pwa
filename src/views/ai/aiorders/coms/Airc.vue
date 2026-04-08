<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2024-03-21 17:10:09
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
        <template v-for="(item, i) in config.dataList.value" :key="i">
          <li v-if="i % 2 == 0" class="stencilItem" @click="preview_action(i)">
            <lazy-component class="cover" :id="`${i}`">
              <NoCacheImg :src="item.fileName ? item.fileName : ''" width="" />
              <div class="info" v-if="initialStatus != 'success'">{{
                initialStatus === 'received'
                  ? '火速制作中'
                  : initialStatus === 'error'
                  ? '生成失败'
                  : '保存图片'
              }}</div>
              <div class="item_btns" v-else>
                <div class="save item_btn" @click.stop="save_action(item.fileName, i)">保存</div>
                <div class="share item_btn" @click.stop="show_delete_single_action(item)">
                  销毁</div
                >
                <div class="report item_btn" @click.stop="showComplaint(item)">
                  {{ btntitle(item) }}</div
                >
              </div>
              <div class="making" v-if="item.appeal === 6">人工制作中 48小时制作完成</div>
              <div class="making" v-if="item.appeal === 5"
                >亲～您的去衣没有问题 无需重做喔💋💋💋</div
              >
            </lazy-component>
          </li>
        </template>
      </ul>
      <ul>
        <template v-for="(item, i) in config.dataList.value" :key="i">
          <li v-if="i % 2 == 1" class="stencilItem" @click="preview_action(i)">
            <lazy-component class="cover" :id="`${i}`">
              <NoCacheImg :src="item.fileName ? item.fileName : ''" width="" />
              <div class="info" v-if="initialStatus != 'success'">{{
                initialStatus === 'received'
                  ? '火速制作中'
                  : initialStatus === 'error'
                  ? '生成失败'
                  : '保存图片'
              }}</div>
              <div class="item_btns" v-else>
                <div class="save item_btn" @click.stop="save_action(item.fileName, i)">保存</div>
                <div class="share item_btn" @click.stop="show_delete_single_action(item)">
                  销毁</div
                >
                <div class="report item_btn" @click.stop="showComplaint(item)">
                  {{ btntitle(item) }}</div
                >
              </div>
              <div class="making" v-if="item.appeal === 6">人工制作中 48小时制作完成</div>
              <div class="making" v-if="item.appeal === 5"
                >亲～您的去衣没有问题 无需重做喔💋💋💋</div
              >
            </lazy-component>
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
        <div class="confirm" @click="delete_single_item()">确定</div>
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
      <span class="content">{{
        selectedItem!.appeal === 3 && selectedItem!.appealNum > 0
          ? '提交人工审核后,如需重做,\n会在48小时内制作完成'
          : '是否要进行人工申诉重新制作'
      }}</span>
      <div class="delete_btns">
        <div class="btn" @click="showcomplaintToast = false">取消</div>
        <div class="confirm" @click="report_action()">确定</div>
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
      :show-save="true"
      :data="(srcs as any)"
      :index="curIndex"
      @close="previewShow = false"
    />
  </Popup>
</template>

<script lang="ts">
  export default {
    name: 'Airc',
  }
</script>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue'
  import {
    AIRCCCCOrderType,
    aiRCorderList,
    complaintOrder,
    deleteAiorders,
    deleteOrder,
  } from '/@/apiFetchHooks/ai'
  import { Popup, Toast } from 'vant'
  import { NoCacheImg } from '/@/components/NoCacheImg'
  import { PullRefreshList } from '/@/components/PullRefreshList'
  import PreviewSwiper from '/@/components/DynamicCell/src/PreviewSwiper.vue'
  const previewShow = ref(false)
  const curIndex = ref(0)
  /**是否申诉：0-未申诉,1-申诉,2-重绘中,3-重绘完成,4-重绘失败,5-驳回 6-转人工处理 7-人工完成*/
  const report_titles = reactive({
    0: '申诉',
    1: '已申诉',
    2: '重绘中',
    3: '重绘完成',
    4: '重绘失败',
    5: '驳回',
    6: '人工处理',
    7: '人工完成',
  })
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

  const { fetchParams, ...config } = aiRCorderList({
    status: 'success',
  })
  config.run()
  const showdeleteToast = ref(false)
  const showsingledeleteToast = ref(false)
  const showcomplaintToast = ref(false)
  const selectedItem = ref<AIRCCCCOrderType>()

  async function delete_action() {
    showdeleteToast.value = false
    Toast.loading({
      message: '删除中...',
      forbidClick: true,
    })

    const resp = await deleteAiorders({ type: 1, status: 'error' })
    if (resp === undefined) {
      Toast.clear()
      Toast.success('删除成功')
      config.refresh()
    }
  }

  function preview_action(index: number) {
    if (initialStatus.value !== 'success') {
      return
    }
    curIndex.value = index
    previewShow.value = true
  }

  function save_action(item: string, index: number) {
    if (initialStatus.value !== 'success') {
      return
    }
    //查看图片
    save_img_action(`${index}`)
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
  const srcs = ref<any[]>()
  watch(
    () => config.dataList.value.length,
    (v) => {
      if (v) {
        srcs.value = config.dataList.value.map((item) => item.fileName)
      } else {
        srcs.value = []
      }
    },
    {
      // deep: true,
    }
  )

  /**单个删除 */
  function show_delete_single_action(item: AIRCCCCOrderType) {
    if (item.appeal === 2 || item.appeal === 6) {
      return
    }
    selectedItem.value = item
    showsingledeleteToast.value = true
  }

  async function delete_single_item() {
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
      showsingledeleteToast.value = false
      config.reload()
    }
  }

  function btntitle(item: AIRCCCCOrderType) {
    if (item.appeal === 3 && item.appealNum > 0) {
      return '人工'
    }
    return report_titles[item.appeal]
  }

  function showComplaint(item: AIRCCCCOrderType) {
    if ((item.appeal === 3 && item.appealNum > 0) || item.appeal === 0) {
      selectedItem.value = item
      showcomplaintToast.value = true
    } else {
      Toast(report_titles[item.appeal])
    }
  }
  async function report_action() {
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
      }
    }
  }
  .ccccc {
    width: 290px;
    height: 190px;
    border-radius: 12px;
    background-color: #fff;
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
      color: #333;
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
        background-color: #7c40ff;
      }
      .confirm {
        color: white;
        background-color: #00cccf;
      }
    }
  }
  .complaint {
    height: 160px;
  }
</style>
