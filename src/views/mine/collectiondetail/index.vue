<!--
 * @Author: zi_qi
 * @Date: 2023-03-02 19:05:50
 * @LastEditors: wangdazhuang
 * @LastEditTime: 2023-03-04 11:13:08
 * @Description: 
-->
<script lang="ts">
export default {
  name: WorksCollectionDetailPageEnum.name,
}
</script>
<script setup lang="ts">
import { WorksCollectionDetailPageEnum } from '/@/enums/pageEnum'
import Page from '/@/layouts/page'
import { Sticky, Icon, Toast } from 'vant'
import { NoCacheImg } from '/@/components/NoCacheImg'
import { useFetchUserCollect } from '/@/apiFetchHooks/home'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { deleteCollectionVideosReq, useFetchUserVideos } from '/@/apiFetchHooks/user'
import { PullRefreshList } from '/@/components/PullRefreshList'
import { appStore } from '/@/store/modules/app'
import { LongVideoCell } from '/@/components/VideoCell'
import { VideoType } from '/@/models/video'

const route = useRoute()
const router = useRouter()
const collectionName = computed(() => route.params.t.toString())
const { data, run } = useFetchUserCollect({
  userId: appStore.getUserInfoState.userId,
  collectionName: collectionName.value,
})

const { ...config } = useFetchUserVideos({
  userId: appStore.getUserInfoState.userId,
  collectionName: collectionName.value,
  pageSize: 10,
})

const info = computed(() => {
  if (data.value && data.value.length) return data.value[0]
})
const collectNum = ref(info.value?.collect || 0)
function handleBack() {
  router.back()
}

onMounted(() => {
  run().then(() => {
    config.run()
  })
})

const editing = ref(false)
const isAll = ref(false)

function delete_action() {
  const items = config.dataList.value.filter((item) => {
    return item.selected == true
  })
  console.log(items.length)
  if (items.length > 0) {
    delete_items(items)
  } else {
    Toast('请至少选中一个视频!')
    return
  }
}

const delete_items = async (items: VideoType[]) => {
  Toast.loading({
    message: '删除中...',
    forbidClick: true,
  })

  const ids = items.map((item) => {
    return item.videoId
  })
  console.log(ids)
  const res = await deleteCollectionVideosReq({ videoId: ids, collectionId: info?.value?.collectionId ?? 0 })
  Toast.clear()
  editing.value = false
  Toast.success('删除成功')
  config.refresh()
}

watch(
  () => editing.value,
  (v) => {
    config.dataList.value = config.dataList.value.map((item) => {
      item.editing = v
      return item
    })
  },
  {
    deep: true,
  }
)


watch(
  () => isAll.value,
  (v) => {
    config.dataList.value = config.dataList.value.map((item) => {
      item.selected = v
      return item
    })
  },
  {
    deep: true,
  }
)



</script>
<template>
  <Page :loading="false">
    <Sticky>
      <div class="back">
        <Icon name="arrow-left" size="24" @click="handleBack" color="#fff" />
      </div>
      <div class="short_button" :class="{ editing_class: editing }" @click="editing = !editing"
        v-if="config.dataList.value.length > 0">{{
          editing ? '取消' : '管理' }}
      </div>
    </Sticky>
    <div class="info">
      <div class="cover">
        <NoCacheImg :src="info?.collectionCoverImg" />
      </div>
      <div class="name">
        <div class="t">{{ info?.collectionName }}</div>
        <div class="num">
          <span>{{ collectNum }}人收藏</span>
          <img src="/@/assets/play/ic_coll.png" alt="" />
          <span>共{{ info?.videoNum }}个视频</span>
        </div>
      </div>
    </div>

    <div class="line"></div>
    <PullRefreshList :config="config">
      <div :class="'hlist'">
        <div class="video" v-for="video in config.dataList.value">
          <LongVideoCell :video="video" />
        </div>
      </div>
    </PullRefreshList>

    <div class="short-eitd-bar" v-if="editing">
      <div class="eidtbtn" @click="isAll = !isAll">{{ !isAll ? '全选' : '取消全选' }}</div>
      <div class="eidtbtn  delete" @click="delete_action()">删除</div>
      <div class="line"></div>
    </div>

  </Page>
</template>
<style lang="less" scoped>
.hlist {
  width: 94%;
  margin: 20px auto 0;
  display: block;
}

.line {
  width: 94%;
  margin: 0 auto;
  margin-top: 20px;
  background: #292A31;
  height: 1px;
}

.info {
  width: 372px;
  margin: 20px auto 0;
  display: flex;
  align-items: center;

  .cover {
    width: 154px;
    height: 87px;
    overflow: hidden;
    border-radius: 4px;

    &>div {
      width: 100%;
      height: 1005;
    }
  }

  .name {
    text-align: left;
    margin-left: 12px;
    flex: 1;
    overflow: hidden;

    .t {
      font-family: PingFangSC-Medium;
      font-size: 16px;
      color: #ffffff;
      letter-spacing: 0;
    }

    .num {
      font-family: PingFangSC-Regular;
      font-size: 11px;
      color: #a4a4b2;
      letter-spacing: 0;
      margin-top: 10px;
      display: flex;
      align-items: center;

      img {
        width: 12px;
        margin: 0 4px 0 12px;
      }
    }
  }
}


.back {
  height: 50px;
  width: 400px;
  text-align: left;
  line-height: 50px;
  background: #14151d;

  .van-icon {
    margin-left: 14px;
  }
}

.short_button {
  z-index: 100;
  position: fixed;
  right: 15px;
  top: 12px;
  font-size: 14px;
  color: #A4A4B2;
}

.editing_class {
  z-index: 100;
  position: fixed;
  right: 15px;
  top: 12px;
  font-size: 14px;
  color: #B93FFF;
}

.short-eitd-bar {
  position: fixed;
  bottom: 2vh;
  height: 60px;
  left: 0;
  width: 100%;
  border-top: 1px solid #292A31;
  z-index: 100;
  display: flex;
  background-color: black;

  .eidtbtn {
    width: 50%;
    font-size: 16px;
    color: #FFFFFF;
    line-height: 60px;
  }

  .delete {
    color: #B93FFF;
  }

  .line {
    position: absolute;
    left: 50%;
    width: 1px;
    height: 25px;
    top: 17.5px;
    background: #292A31;
  }
}
</style>
