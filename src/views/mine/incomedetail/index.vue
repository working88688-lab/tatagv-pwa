<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-21 20:37:14
 * @LastEditTime: 2023-03-02 17:15:01
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/incomedetail/index.vue
-->
<template>
    <Page :loading="false">
        <HeaderTab title="购买详情" />
        <PullRefresh v-model="refreshing" @refresh="onRefresh">
            <List v-model:loading="loading" :finished="finished" finished-text="沒有更多了" @load="getList" class="container">
                <div v-if="array.length == 0 && !loading" class="none">
                    <img src="/@/assets/ic_none.png" style="width: 100px; margin-top: 100px" />
                </div>
                <div class="list" v-else>
                    <div v-for="(item, i) in array" class="item" :key="i">
                        <div class="left">
                            <div class="name">{{ item.buyerNickName }}</div>
                            <span>{{ format(item.createdAt) }}</span>
                        </div>
                        <p>+{{ item.gold }}</p>
                    </div>
                </div>
            </List>
        </PullRefresh>
    </Page>
</template>

<script lang="ts">
import { IncomeDetailPageEnum } from '/@/enums/pageEnum'
import { computed, reactive, ref } from 'vue';
import { PullRefresh, List } from 'vant'
import Page from '/@/layouts/page';
import { HeaderTab } from '/@/components/HeaderTab';
import { incomevideodetails } from '/@/apiFetchHooks/account';
import Moment from 'moment'
Moment.locale('zh-cn')
const format = (val: any) => Moment(val).format('YYYY-MM-DD HH:mm:ss')
export default {
    name: IncomeDetailPageEnum.name,
}
</script>

<script lang="ts" setup>
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const refreshing = ref(false)
const finished = ref(false)
const loading = ref(false)
const array = ref<any>([])
const id = computed(() => Number(route.query.id))

const pageParams = reactive({
    page: 1,
    pageSize: 20,
    id: id.value,
})

const getList = async () => {
    loading.value = true
    const action = incomevideodetails
    const { data } = await action(pageParams)
    if (data.length === 0) {
        finished.value = true
        loading.value = false
        return
    }
    pageParams.page++
    array.value.push(...data)
    loading.value = false
    if (data.length < pageParams.pageSize) {
        finished.value = true
        return
    }
}

const onRefresh = async () => {
    array.value = []
    pageParams.page = 1
    refreshing.value = false
    finished.value = false
    getList()
}

</script>

<style lang="less" scoped>
.container {
    overflow: scroll;
    height: calc(100vh - 50px);

    .list {
        width: 95%;
        margin: 0 auto;
        margin-top: 15px;

        .item {
            height: 66px;
            margin: 0 auto;
            background: #262736;
            border-radius: 6px;
            display: flex;
            justify-content: space-between;
            padding: 0 10px;
            color: white;
            align-items: center;
            text-align: left;
            margin-bottom: 10px;

            .left {
                display: flex;
                flex-direction: column;
                justify-content: center;

                .name {
                    font-weight: bold;
                    font-size: 14px;
                }

                span {
                    font-size: 12px;
                    margin-top: 6px;
                    color: #A4A4B2;
                }
            }

            p {
                font-size: 20px;
                text-align: right;
                font-weight: bold;
                color: #B93FFF;
            }
        }
    }
}
</style>
