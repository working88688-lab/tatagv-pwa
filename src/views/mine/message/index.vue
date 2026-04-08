<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 14:28:42
 * @LastEditTime: 2023-03-07 11:35:33
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/message/index.vue
-->
<template>
    <Page :loading="false">
        <HeaderTab title="消息" />
        <div class="item item-f" @click="item_action(EvaMessagePageEnum.path)">
            <img src="/@/assets1/mine/message/comment.png" alt="" class="icon">
            <div class="center">
                <span class="title">评价</span>
                <span class="subtitle">{{ messageItem.commentNoticeData ?? '暂无消息' }}</span>
            </div>
            <div class="unread" v-if="messageItem && messageItem.commentNoticeNum > 0"></div>
            <img src="/@/assets1/mine/arrow_white.png" alt="" width="6" height="9" class="arrow">
        </div>

        <div class="item" @click="item_action(FansMessagePageEnum.path)">
            <img src="/@/assets1/mine/message/fans.png" alt="" class="icon">
            <div class="center">
                <span class="title">新粉丝</span>
                <span class="subtitle">{{ messageItem.followedNoticedData ?? '暂无消息' }}</span>
            </div>
            <div class="unread" v-if="messageItem && messageItem.followedNoticedNum > 0">
            </div>
            <img src="/@/assets1/mine/arrow_white.png" alt="" width="6" height="9" class="arrow">

        </div>

        <div class="item" @click="openCustomer">
            <img src="/@/assets1/mine/message/online.png" alt="" class="icon">
            <div class="center">
                <span class="title">在线客服</span>
                <span class="subtitle">有什么问题您和我说哦，我马上来帮您！</span>
            </div>
        </div>

        <div class="item" @click="item_action(AnnMessagePageEnum.path)">
            <img src="/@/assets1/mine/message/announce.png" alt="" class="icon">
            <div class="center">
                <span class="title">系统通知</span>
                <span class="subtitle">{{ messageItem.sysNoticeData ?? '暂无消息' }}</span>
            </div>
            <div class="unread" v-if="messageItem && messageItem.sysNoticeNum > 0"></div>
            <img src="/@/assets1/mine/arrow_white.png" alt="" width="6" height="9" class="arrow">
        </div>
    </Page>
</template>

<script lang="ts">
import { MessageCenterPageEnum, ContactOfficialPageEnum, AnnMessagePageEnum, FansMessagePageEnum, EvaMessagePageEnum, LikeMessagePageEnum } from '/@/enums/pageEnum'
import { useFetchCustomer } from '/@/apiFetchHooks/sys/customer';
import { getMsgNoticeNum, MessageCountItem, useFetchAppAnnouncementList } from '/@/apiFetchHooks/sys/sys';
import { onMounted, ref } from 'vue';
export default {
    name: MessageCenterPageEnum.name,
}
</script>

<script lang="ts" setup>
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import { useRouter } from 'vue-router'
const { data: customerUrl } = useFetchCustomer()
const { run, data } = useFetchAppAnnouncementList({ page: 1, pageSize: 10 })
const messageItem = ref<MessageCountItem>({} as MessageCountItem)
const router = useRouter()
const openCustomer = () => {
    // @ts-ignore
    window.location = customerUrl.value?.signUrl
}
function item_action(path: string) {
    router.push({ path: path })
}

onMounted(() => {
    run()
    getMessageunread()
})

const getMessageunread = async () => {
    const data = await getMsgNoticeNum()
    if (data) {
        messageItem.value = data
    }
}

</script>

<style lang="less" scoped>
.item {
    height: 50px;
    width: 94%;
    margin: 0 auto;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    color: white;

    .icon {
        width: 50px;
        height: 50px;
    }

    .center {
        margin-left: 12px;
        height: 100%;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;

        span {
            display: block;
            text-align: left;
        }

        .title {
            font-size: 16px;
            font-weight: medium;
        }

        .subtitle {
            font-size: 12px;
            color: #9897A7;
            margin-top: 2px;
        }
    }

    .unread {
        width: 8px;
        height: 8px;
        border-radius: 4px;
        background-color: #FF0000;
        margin-right: 10px;
    }
}

.item-f {
    margin-top: 20px;
}
</style>
