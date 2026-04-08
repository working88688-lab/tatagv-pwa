<!--
 * @Author: zi_qi
 * @Date: 2021-12-09 11:44:22
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-02-18 10:45:53
 * @Description: 
-->
<script setup lang="ts">
import Page from '/@/layouts/page/'
import { HeaderTab } from '/@/components/HeaderTab'
import { ContactRes, rentalList } from '/@/apiFetchHooks/sys/sys'
import { onMounted } from 'vue'
import { ref } from 'vue'
import { useCopyToClipboard } from '/@/hooks/web/useCopyToClipboard'
import { Toast } from 'vant'
import { useFetchCustomer } from '/@/apiFetchHooks/sys/customer'
const contactData = ref<ContactRes[] | any>()
function handleCopy(text: string) {
  const { clipboardRef, isSuccessRef } = useCopyToClipboard(text)
  clipboardRef.value = text
  if (isSuccessRef.value) {
    Toast('复制成功~')
  }
}
async function getdata() {
  const data = await rentalList()
  contactData.value = data
}
const { data: customerUrl } = useFetchCustomer()

function handleOpenCustom() {
  // @ts-ignore
  window.open(customerUrl.value?.signUrl)
}
onMounted(() => {
  getdata()
})
</script>

<template>
  <Page :loading="false" class="view">
    <HeaderTab title="商务合作">
      <div class="rule" @click="handleOpenCustom">联系官方</div>
    </HeaderTab>
    <div class="contact">
      <div class="info_box">
        <div class="icon_box">
          <div class="icon">
          </div>
        </div>
        <div class="info">
          <div class="title">诚招代理！广告招租！</div>
          <div class="mei">★实力雄厚，预算充足</div>
          <div class="info_num">★一次推广，终身收益
          </div>
          <div class="info_num">★超高转化率，随时结算
          </div>
          <div class="info_num">官方唯一指定商务合作联系方式： </div>
          <div class="con_list">
            <div class="con_item" v-for="item in contactData" :key="item.id">
              <div class="con_title">{{ item.title }}：{{ item.contactNo }}</div>
              <div class="copy_btn" @click="handleCopy(item.contactNo)">复制</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Page>
</template>

<style lang="less" scoped>
.view {
  background-color: rgb(241, 242, 248);

  .rule {
    position: absolute;
    right: 3%;
    top: 0;
    height: 50px;
    line-height: 50px;
    color: #000;
    font-size: 14px;
  }

  .contact {
    width: 94%;
    margin: 0 auto;
    margin-top: 20px;

    .info_box {
      display: flex;

      .icon_box {
        width: 50px;

        .icon {
          width: 50px;
          height: 50px;
          position: relative;

          img {
            width: 100%;
            height: 100%;
          }

          .off {
            width: 30px;
            height: 15px;
            position: absolute;
            right: 0;
            bottom: 0;

            img {
              width: 100%;
              height: 100%;
            }
          }
        }
      }

      .info {
        margin-left: 10px;
        flex: 1;
        color: #000;
        text-align: left;
        font-size: 12px;
        background-color: white;
        border-radius: 10px;
        padding: 12px;

        .title {
          font-size: 16px;
        }

        .mei {
          margin-top: 10px;
          color: rgb(147, 147, 147);
          font-size: 12px;
        }

        .info_num {
          margin-top: 15px;
          color: rgb(147, 147, 147);
          font-size: 12px;
        }

        .con_list {
          .con_item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 20px;

            .copy_btn {
              width: 60px;
              height: 20px;
              text-align: center;
              line-height: 20px;
              border-radius: 10px;
              background: white;
              border: 1px solid #F5008D;
              color: #F5008D;
            }
          }
        }
      }
    }
  }
}
</style>
