<!--
 * @Author: wangdazhuang
 * @Date: 2022-06-25 15:44:17
 * @LastEditTime: 2023-03-01 10:45:35
 * @LastEditors: wangdazhuang
 * @Description: 
 * @FilePath: /nantong_app/src/views/mine/spreaddata/index.vue
-->
<template>
    <div class="view">
        <header>
            <button class="button" @click="back">
                <Icon name="arrow-left" color="#fff" size="25" />
            </button>
            <span>推广数据</span>
            <p @click="item_action(ProfitDetailPageEnum.path)">收益明细</p>
        </header>
        <div class="card">
            <div class="withdraw" @click="item_action(WithDrawPageEnum.path)">
                <!-- <img src="/@/assets1/mine/share/withdraw_long.png" alt=""> -->
            </div>
            <div class="line1">
                <span>可提现</span>
                <span>总收益</span>
            </div>
            <div class="line2">
                <span>{{ resp.brokerage ?? 0 }}</span>
                <span>0</span>
            </div>
        </div>
        <div class="card2">
            <div class="top">
                <div class="item">
                    <div class="value">{{ resp.brokerageMonth ?? 0 }}}</div>
                    <div class="key">当月收益（元）</div>
                </div>
                <div class="item">
                    <div class="value">{{ resp.performanceMonth ?? 0 }}</div>
                    <div class="key">当月业绩（元）</div>
                </div>
                <div class="item">
                    <div class="value">{{ resp.inviteUserMonthNum ?? 0 }}}</div>
                    <div class="key">当月推广数</div>
                </div>

                <div class="line1x"></div>
                <div class="line2x"></div>
            </div>
            <div class="top">
                <div class="item">
                    <div class="value">{{ resp.brokerageToday ?? 0 }}</div>
                    <div class="key">今日收益（元）</div>
                </div>
                <div class="item">
                    <div class="value">{{ resp.performanceToday ?? 0 }}</div>
                    <div class="key">今日业绩（元）</div>
                </div>
                <div class="item">
                    <div class="value">{{ resp.inviteUserTodayNum ?? 0 }}</div>
                    <div class="key">今日推广数</div>
                </div>
                <div class="line1x"></div>
                <div class="line2x"></div>
            </div>
        </div>
        <div class="t1">直推总统计</div>
        <div class="xxxxx">
            <span>直推用户数</span>
            <p>{{ resp.inviteUserNum ?? 0 }}</p>
        </div>
        <div class="xxxxx">
            <span>直推付费用户</span>
            <p>{{ resp.twoInviteUserNum ?? 0 }}</p>
        </div>
        <div class="xxxxx">
            <span>直属下级代理</span>
            <p>{{ resp.threeInviteUserNum ?? 0 }}</p>
        </div>
    </div>
</template>

<script lang="ts">
import { SpreadDataageEnum, ProfitDetailPageEnum, WithDrawPageEnum } from '/@/enums/pageEnum'
import { proxyData } from '/@/apiFetchHooks/sys/tran';
export default {
    name: SpreadDataageEnum.name,
}
</script>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { Icon } from 'vant';
import { computed, onMounted, ref } from 'vue'
import { appStore } from '/@/store/modules/app'
const bala = computed(() => appStore.getUserAssets.bala)
const router = useRouter()
const resp = ref<any>({})
const userInfo = computed(() => appStore.getUserInfoState)
const back = () => {
    router.go(-1)
}

function item_action(path: string) {
    router.push({ path: path })
}

const getData = async () => {
    const data = await proxyData()
    resp.value = data
}

onMounted(() => {
    getData()
})
</script>

<style lang="less" scoped>
.view {
    width: 100%;
    height: 100vh;
    overflow-x: hidden;
    overflow-y: scroll;

    background-size: 100% 100%;

    header {
        width: 100%;
        padding: 15px 0;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;
        position: relative;
        border-bottom: 0.5px #2C2C2F solid;

        span {
            font-weight: 500;
            font-size: 16px;
        }

        p {
            position: absolute;
            right: 40px;
            font-size: 16px;
            color: #FFFFFF;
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
    }

    .card {
        width: 360px;
        height: 146px;
        margin: 0 auto;
        margin-top: 20px;
        // background: url('/@/assets1/mine/share/spread_2.png') no-repeat;
        background-size: 100% 100%;
        position: relative;

        .withdraw {
            width: 230px;
            height: 42px;
            position: absolute;
            bottom: 10px;
            left: 69px;

            img {
                width: 100%;
                height: 100%;
            }
        }

        .line1 {
            width: 260px;
            height: 20px;
            margin: 0 auto;
            padding-top: 20px;
            display: flex;
            justify-content: space-between;

            span {
                font-size: 14px;
                color: #382304;
            }
        }

        .line2 {
            width: 260px;
            height: 25px;
            margin: 0 auto;
            margin-top: 5px;
            display: flex;
            justify-content: space-between;

            span {
                width: 40px;
                font-family: PingFangSC-Semibold;
                font-size: 20px;
                text-align: center;
            }
        }
    }

    .card2 {
        width: 360px;
        height: 173px;
        margin: 0 auto;
        margin-top: 20px;
        // background: url('/@/assets1/mine/share/spreaddatabg.png') no-repeat;
        background-size: 100% 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-evenly;

        .top {
            width: 320px;
            height: 50px;
            display: flex;
            position: relative;

            .item {
                width: 33.3%;
                height: 50px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                align-items: center;

                .value {
                    font-family: PingFangSC-Medium;
                    font-size: 18px;
                    text-align: center;
                    color: #E6CF97;
                }

                .key {
                    width: 100%;
                    height: 18px;
                    line-height: 18px;
                    font-size: 12px;
                    color: #E6CF97;
                    text-align: center;
                }
            }

            .line1x {
                position: absolute;
                width: 1px;
                background-color: #EED6AD;
                height: 30px;
                top: 10px;
                left: 33.3%;
            }

            .line2x {
                position: absolute;
                width: 1px;
                background-color: #EED6AD;
                height: 30px;
                top: 10px;
                left: 66.6%;
            }
        }
    }

    .t1 {
        width: 360px;
        height: 25px;
        margin: 0 auto;
        margin-top: 20px;
        text-align: left;
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #E6CF97;
    }

    .xxxxx {
        width: 360px;
        height: 20px;
        margin: 0 auto;
        margin-top: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        span {
            font-size: 12px;
            color: #FFFFFF;
        }

        p {
            margin-right: 10px;
            font-family: PingFangSC-Medium;
            font-size: 18px;
            color: #E6CF97;
        }
    }
}
</style>
