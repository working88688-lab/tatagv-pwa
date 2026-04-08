<!--
 * @Author: zi_qi
 * @Date: 2022-02-09 16:19:59
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-02-27 17:23:31
 * @Description: 
-->
<script lang="ts">
import { ActivityCenterPageEnum } from '/@/enums/pageEnum'
export default {
    name: ActivityCenterPageEnum.name,
}
</script>
<script setup lang="ts">
import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import { useFetchActiveList } from '/@/apiFetchHooks/active'
import { PullRefreshList } from '/@/components/PullRefreshList'
import { Image } from '/@/components/Image'
import { newTime } from '/@/utils/time'
import { useAdJump } from '/@/hooks/web/useAdJump'
import { onMounted } from 'vue'
const { ...config } = useFetchActiveList()
function handleToinfo(url: string) {
    useAdJump(url)
}
function statusTxt(v: number) {
    switch (v) {
        case 1:
            return '活动即将开始，敬请期待'
        case 2:
            return '活动正在进行中'
        case 3:
            return '活动已结束'
    }
}
onMounted(() => {
    config.run()
})
</script>

<template>
    <Page :loading="false">
        <HeaderTab title="活动中心" />
        <div class="ac_in">
            <PullRefreshList :config="config">
                <div class="item" v-for="ac in config.dataList.value" @click="handleToinfo(ac.actUrl)">
                    <div class="ac_img">
                        <Image :src="ac.coverPicture" />
                        <!-- <div class="end-cover" v-if="ac.activityStatus === 3"></div> -->
                    </div>
                    <div class="title">{{ ac.actTitle }}</div>
                    <section>
                        <div class="time"> {{ statusTxt(ac.activityStatus) }} </div>
                        <!-- <div class="status" :class="{ end: ac.activityStatus === 3, notIn: ac.activityStatus === 1 }">{{
                                                                                                        statusTxt(ac.activityStatus)
                                                                                                    }}</div> -->
                    </section>
                </div>
            </PullRefreshList>
        </div>
    </Page>
</template>
<style lang="less" scoped>
.ac_in {
    width: 94%;
    margin: 0 auto;
    margin-top: 5px;

    .item {
        margin-bottom: 10px;
        padding-bottom: 10px;
        color: #000;

        .ac_img {
            width: 100%;
            border-radius: 10px;
            height: 200px;
            overflow: hidden;
            position: relative;

            &>div {
                width: 100%;
                height: 100%;
            }

            .end-cover {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.5);
            }
        }

        .title {
            text-align: left;
            font-weight: bold;
            margin-top: 5px;
            font-size: 16px;
        }

        section {
            margin-top: 5px;
            width: 100%;
            display: flex;
            justify-content: space-between;

            .time {
                text-align: left;
                font-size: 14px;
                color: #666666;
            }

            .status {
                flex: 1;
                color: rgb(255, 108, 0);
            }

            .end {
                color: rgb(139, 139, 143);
            }

            .notIn {
                color: #000;
            }
        }
    }
}
</style>
