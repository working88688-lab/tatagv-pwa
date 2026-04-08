<script lang="ts">
import { RechargeListPageEnum } from '/@/enums/pageEnum'

export default {
    name: RechargeListPageEnum.name,
}
</script>


<script setup lang="ts">

import { useFetchGetRechList } from '/@/apiFetchHooks/sys/tran'

import Page from '/@/layouts/page'
import { HeaderTab } from '/@/components/HeaderTab'
import { PullRefreshList } from '/@/components/PullRefreshList'
import { onMounted, reactive } from 'vue'
import { timeFormat, timeDate } from '/@/utils/time'
import ali from '/@/assets1/mine/vip/ic_p_zfb.png'
import wx from '/@/assets1/mine/vip/ic_p_wx.png'
import bal from '/@/assets1/mine/vip/ic_p_balance.png'
import yun from '/@/assets1/mine/vip/ic_p_balance.png'


const { ...config } = useFetchGetRechList()

const icons = reactive<any>({
    0: bal,
    1: ali,
    2: wx,
    3: yun,
})

onMounted(() => {
    config.run()
})
</script>

<template>
    <Page :loading="false" class="view">
        <HeaderTab title="充值记录" :whiteskin="true" />
        <div>
            <PullRefreshList :config="config">
                <div class="item" v-for="item in config.dataList.value" :key="item.tradeNo">
                    <img :src="icons[item.payType ?? 0]" alt="" height="36" width="36" />
                    <div class="right">
                        <div class="righttop">
                            <div class="title">
                                {{ item.title }}
                            </div>
                            <div class=" count">
                                <div>-{{ item.money }}</div>
                                <div class="yuan"> 元</div>
                            </div>
                        </div>
                        <div class="rightbottom">
                            <div class="ordernumber">订单编号:{{ item.tradeNo }}</div>
                            <div class="date" style="text-align: right">{{ timeFormat(item.createdAt) }}</div>
                        </div>
                    </div>
                </div>
            </PullRefreshList>
        </div>
    </Page>
</template>

<style lang="less" scoped>
.item {
    background-color: white;
    border-radius: 8px;
    width: 94%;
    margin: 0 auto;
    height: 85px;
    margin-top: 10px;
    display: flex;
    flex-direction: row;
    align-items: center;

    .right {
        margin: 18px 10px;
        height: 60px;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;

        .righttop {
            height: 28px;
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            color: #000;

            .title {
                font-size: 16px;
                font-weight: medium;
            }

            .count {
                font-weight: bold;
                font-size: 20px;
                display: flex;
                flex-direction: row;
                align-content: center;
                justify-content: center;
                color: #FE0303;

                .yuan {
                    margin-top: 3px;
                    font-size: 14px;
                }
            }
        }

        .rightbottom {
            height: 26px;
            display: flex;
            text-align: left;
            flex-direction: row;
            justify-content: space-between;
            font-size: 11px;
            color: #999;
        }
    }

    img {
        margin-left: 12px;
    }
}
</style>


<style lang="less" scoped>
.view {
    background-color: rgb(242, 242, 242);
}
</style>
