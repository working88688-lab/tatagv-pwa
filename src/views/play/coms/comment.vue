<!--
 * @Author: lichunfeng
 * @Date: 2021-10-15 16:32:29
 * @LastEditors: zi_qi
 * @LastEditTime: 2023-03-08 20:01:14
 * @Description: 
-->
<template>
  <div class="commentBox">
    <PullRefresh v-model="refreshing" @refresh="refresh" style="width: 100%; height: 100%; flex: 1">
      <AdComment />
      <List
        v-model:loading="loading"
        :finished="finished"
        finished-text="沒有更多了"
        @load="getList"
        class="commentList"
      >
        <div v-if="listData.length">
          <CommItem
            v-for="(item, index) in listData"
            :key="index"
            :item="item"
            :target="target"
            @getReplay="getReplay(item)"
            @replay="handleReplay(item, item.commentId)"
            @like="setLike(item)"
          >
            <div
              v-if="item.reply && item.reply.length > 0"
              style="display: flex; flex-direction: column; align-items: flex-start"
            >
              <CommItem
                v-for="(reItem, index) in item.reply"
                :key="index"
                :item="reItem"
                :target="target"
                @replay="handleReplay(reItem, item.commentId)"
                @like="setLike(reItem)"
              ></CommItem>
              <button class="more" @click.stop="item.reply = undefined"
                >收起全部{{ item.reply.length }}条回复</button
              >
            </div>
          </CommItem>
        </div>

        <div class="none" v-else>
          <img src="/@/assets/errors/base_ic_search_empty.png" alt="" />
        </div>
      </List>
    </PullRefresh>

    <div class="replyBox">
      <div class="inputBox">
        <!-- <img src="/@/assets/sys/ic_pen.png" alt="" /> -->
        <input
          type="text"
          id="put"
          class="replyPut"
          ref="put"
          v-model.trim="addParams.content"
          :placeholder="placeholder"
          @blur="blur"
          :style="{ fontSize: `14px` }"
        />
        <div class="btn" @click="addComment">
          <img src="/@/assets/play/ic_comm.png" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'Comment',
  }
</script>

<script lang="ts" setup>
  import { List, PullRefresh, Toast } from 'vant'
  import { computed, onMounted, reactive, ref } from 'vue'
  import CommItem from './commentItem.vue'
  import {
    /** 评论列表 */
    videoCommentList,
    /** 添加评论 */
    videoSaveComment,
    /** 评论点赞 */
    videoSaveCommentLike,
    /** 取消评论点赞 */
    videoUnLikeComment,
  } from '/@/apiFetchHooks/comment'
  import { AdComment } from '/@/components/AdComment'
  import { appStore } from '/@/store/modules/app'

  const props = defineProps<{
    target: { [propName: string]: any }
  }>()

  const emits = defineEmits<{
    (event: 'commeneded', targetId: number): void
    (event: 'close'): void
  }>()

  const refreshing = ref(false)
  const loading = ref(false)
  const finished = ref(false)

  const placeholder = ref('发条有爱的评论吧')
  const vipStatus = computed(() => appStore.getUserIsVipStatus || appStore.getUserIsCinemaVIPStatus)

  const listData = ref<any>([])
  const put = ref()
  const pageParams = reactive({
    videoId: props.target.targetId ?? props.target.videoId,
    page: 1,
    pageSize: 100,
  })

  const addParams = reactive<any>({
    content: '',
    videoId: props.target.targetId ?? props.target.videoId,
    parentId: undefined,
    topId: undefined,
  })

  const likeParams = reactive({
    commentId: 0,
  })

  const getList = async () => {
    loading.value = true
    const { data } = await videoCommentList(pageParams)
    loading.value = false
    if (data.length == 0) {
      finished.value = true
      return
    }
    pageParams.page++
    data.forEach((i: any) => {
      if (i.reply?.length > 1) {
        i.fold = true
      }
    })
    listData.value.push(...data)
    if (data.length < pageParams.pageSize) {
      finished.value = true
    }
  }

  const refresh = () => {
    refreshing.value = false
    finished.value = false
    pageParams.page = 1
    listData.value = []
    getList()
  }

  const blur = () => {
    placeholder.value = '发条有爱的评论吧'
    setTimeout(() => {
      addParams.parentId = undefined
      addParams.topId = undefined
    }, 500)
  }

  const getReplay = async (item: any) => {
    const params = {
      videoId: props.target.targetId ?? props.target.videoId,
      page: 1,
      pageSize: 100,
      parentId: item.commentId,
    }
    loading.value = true
    const { data } = await videoCommentList(params)
    item.reply = data
  }

  const handleReplay = (item: any, topId?: number) => {
    addParams.content = ''
    addParams.parentId = item.commentId
    addParams.topId = topId || undefined
    placeholder.value = `回复${item.nickName}`
    let dom = put.value
    dom?.focus()
  }
  const canComment = computed(() => appStore.getUserIsVipStatus)
  const addComment = async () => {
    if (!canComment.value) {
      appStore.commitPermissionTip({ show: true, text: '权限不足', msg: '开通会员才能评论哦！' })
      return
    }
    if (!addParams.content) {
      Toast.fail('评论不能为空')
      return
    }
    let res = await videoSaveComment(addParams)
    refresh()
    Toast.success('评论成功')
    addParams.content = ''
    emits('commeneded', props.target.targetId ?? props.target.videoId)
  }

  const setLike = async (item: any) => {
    let action = item.isLike ? videoUnLikeComment : videoSaveCommentLike
    if (item.isLike) {
      item.fakeLikes--
      item.isLike = false
    } else {
      item.fakeLikes++
      item.isLike = true
    }
    likeParams.commentId = item.commentId
    let res = await action(likeParams)
  }

  onMounted(() => {
    getList()
  })
</script>

<style lang="less" scoped>
  button {
    background: none;
    border: none;
    outline: none;
  }
  .commentBox {
    width: 360px;
    margin: 0 auto;
    height: calc(100% - 58px);
    display: flex;
    flex-direction: column;
    align-items: center;
    .commentList {
      width: 100%;
      height: calc(100% - 36px);
      flex: 1;
      padding-bottom: 50px;
      overflow: auto;
      .more {
        background: none;
        border: none;
        outline: none;
        color: #333;
        font-size: 13px;
      }
      .none {
        width: 120px;
        margin: 30px auto 0;
        img {
          width: 120px;
        }
      }
    }

    .replyBox {
      width: 400px;
      height: 88px;
      display: flex;
      justify-content: center;
      background: #2c263f;
      box-shadow: 0 -1px 15px 0 rgba(0, 0, 0, 0.34);
      position: fixed;
      bottom: 0;
      left: 0;
      .inputBox {
        width: 372px;
        height: 40px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #363362;
        border-radius: 20px;
        margin-top: 11px;
        img {
          width: 24px;
        }
        input {
          flex: 1;
          background: none;
          border: none;
          outline: none;
          font-family: PingFangSC-Medium;
          color: #fff;
          padding-left: 20px;
        }
      }
      .btn {
        width: 20px;
        height: 20px;
        margin-right: 10px;
        img {
          width: 100%;
          height: 100%;
        }
      }
    }
  }
</style>
