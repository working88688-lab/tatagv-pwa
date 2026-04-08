<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-08 19:41:44
 * @Description: 
-->
<template>
  <div class="commentBox">
    <List
      v-model:loading="loading"
      :finished="finished"
      finished-text="沒有更多了"
      @load="getList"
      class="commentList"
    >
      <img
        v-if="listData.data.length == 0 && !loading"
        class="none"
        src="/@/assets/errors/data_empty.png"
        style="width: 30%; margin: auto; margin-top: 50px"
      />
      <CommItem
        v-for="(item, index) in listData.data"
        :key="index"
        :item="item"
        :target="data"
        @getReplay="getReplay(item)"
        @replay="handleReplay(item, item.commentId)"
        @like="setLike(item)"
      >
        <CommItem
          v-for="(reItem, index) in item.reply"
          :key="index"
          :item="reItem"
          :target="data"
          @replay="handleReplay(reItem, item.commentId)"
          @like="setLike(reItem)"
        ></CommItem>
        <button class="more" @click.stop="item.reply = undefined">---收起评论</button>
      </CommItem>
    </List>
    <div class="replyBox">
      <input
        type="text"
        id="put"
        class="replyPut"
        v-model.trim="content"
        :placeholder="placeholder"
        @blur="blur"
        :style="{ fontSize: size14 }"
      />
      <button @click="isChild ? replayComment() : addComment()"> 发布 </button>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'Comment',
  }
</script>

<script lang="ts" setup>
  import { List, Toast } from 'vant'
  import { computed, onMounted, reactive, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import CommItem from './commentItem.vue'
  import {
    /** 评论列表 */
    commentList,
    /** 添加评论 */
    saveComment,
    /** 评论点赞 */
    saveCommentLike,
    /** 取消评论点赞 */
    unLikeComment,
  } from '/@/apiFetchHooks/community'
  import { useAdaptPx, useAdaptSpacing } from '/@/hooks/web/useComputedStyle'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    data: { [propName: string]: any }
    // seek?: boolean
  }>()

  const emits = defineEmits<{
    (event: 'commeneded', targetId: number): void
  }>()

  const commentBoxPaddingStyle = computed(() => useAdaptSpacing(16, 0, 16, 0))
  const commentListPaddingStyle = computed(() => useAdaptSpacing(0, 16, 0, 16))
  const size14 = computed(() => useAdaptPx(14))

  // const userInfo = computed(() => appStore.getUserInfoState)
  const router = useRouter()
  const vipStatus = computed(() => appStore.getUserIsVipStatus)
  const loading = ref(false)
  const finished = ref(false)
  const isChild = ref(false)
  const content = ref('')
  const placeholder = ref('請留下您的評論吧~')

  const listData = reactive({
    data: <any>[],
    domain: '',
  })

  const pageParams = reactive({
    dynamicId: props.data.targetId,
    page: 1,
    pageSize: 20,
    parentId: undefined,
  })

  const addParams = reactive({
    content: '',
    dynamicId: props.data.targetId,
  })

  const reParams = reactive<any>({
    content: '',
    dynamicId: props.data.targetId,
    parentId: 0,
    topId: undefined,
  })

  const getList = async () => {
    loading.value = true
    const { data } = await commentList(pageParams)
    loading.value = false
    if (data.length == 0) {
      finished.value = true
      return
    }
    listData.data.push(...data)
    if (data.length < pageParams.pageSize) {
      finished.value = true
    }
  }

  const refresh = async () => {
    loading.value = true
    listData.data = []
    getList()
  }

  const blur = () => {
    placeholder.value = '請留下您的評論吧~'
  }

  const getReplay = async (item: any) => {
    if (!item.replyNum) return
    const params = {
      dynamicId: props.data.targetId,
      page: 1,
      pageSize: 100,
      parentId: item.commentId,
    }
    loading.value = true
    const { data } = await commentList(params)
    loading.value = false
    item.reply = data
  }

  const handleReplay = (item: any, topId?: number) => {
    isChild.value = true
    reParams.parentId = item.commentId
    reParams.topId = topId || undefined
    placeholder.value = `回复${item.nickName}`
    let dom = document.getElementById('put')
    dom?.focus()
  }

  const addComment = async () => {
    if (!vipStatus.value) {
      // appStore.commitChangeIsViewVipTip(true)
      // return
    }
    if (!content.value) {
      Toast.fail('评论不能为空')
      return
    }
    addParams.content = content.value
    let res = await saveComment(addParams)
    refresh()
    Toast.success('评论成功')
    content.value = ''
    isChild.value = false
    emits('commeneded', props.data.targetId)
  }

  const replayComment = async () => {
    if (!vipStatus.value) {
      // appStore.commitChangeIsViewVipTip(true)
      // return
    }
    if (!content.value) {
      Toast.fail('评论不能为空')
      return
    }
    reParams.content = content.value
    // const action = props.data.seek ? saveSeekComment : saveComment
    let res = await saveComment(reParams)
    refresh()
    Toast.success('评论成功')
    content.value = ''
    isChild.value = false
    emits('commeneded', props.data.targetId)
  }

  const setLike = async (item: any) => {
    if (item.isLike) {
      item.fakeLikes--
      item.isLike = false
    } else {
      item.fakeLikes++
      item.isLike = true
    }
    let action = null
    action = item.isLike ? saveCommentLike : unLikeComment
    await action({ commentId: item.commentId })
  }

  onMounted(() => {
    getList()
  })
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
    outline: none;
  }
  .commentBox {
    width: 100%;
    height: 100%;
    padding: 16px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    .commentList {
      width: 100%;
      padding: 0 16px;
      height: calc(100% - 36px);
      flex: 1;
      padding-bottom: 50px;
      overflow: auto;
      .more {
        width: 100%;
        padding-left: 10px;
        background: none;
        border: none;
        outline: none;
        color: rgba(255, 255, 255, 0.6);
        font-size: 13px;
        text-align: left;
      }
    }

    .replyBox {
      width: 95%;
      height: 38px;
      // padding: 0 20px;
      // position: fixed;
      // bottom: 5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-shrink: 0;

      margin-top: 10px;
      input {
        height: 100%;
        flex: 1;
        background: none;
        border: none;
        outline: none;
        font-family: PingFangSC-Medium;
        padding-left: 10px;
        color: #fff;
        margin-right: 10px;
        border-radius: 19px;
        background: #333;
      }
      button {
        width: 80px;
        height: 100%;
        background: #ff9000;
        border-radius: 19px;
        font-family: PingFangSC-Medium;
        font-size: 14px;
        color: #000000;
      }
    }
  }
</style>
