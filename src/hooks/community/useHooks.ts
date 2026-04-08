/*
 * @Author: lichunfeng
 * @Date: 2021-11-16 10:56:53
 * @LastEditors: lichunfeng
 * @LastEditTime: 2023-02-24 11:27:53
 * @Description:
 */

import { computed } from 'vue'

import ic_vip_zhou from '/@/assets/vip/ic_vip_zhou.png'
import ic_vip_yue from '/@/assets/vip/ic_vip_yue.png'
import ic_vip_yj from '/@/assets/vip/ic_vip_yj.png'
import ic_vip_ry from '/@/assets/vip/ic_vip_ry.png'

import ic_girl from '/@/assets/sys/ic_girl.png'
import ic_boy from '/@/assets/sys/ic_boy.png'

import { ImagePreview } from 'vant'
import { appStore } from '/@/store/modules/app'
import Moment from 'moment'
Moment.locale('zh-cn')

const vipStatus = computed(() => appStore.getUserIsVipStatus)

export function useNumFormat(num: number, plus = true) {
  if (num >= 10000) {
    return Math.round(num / 1000) / 10 + (plus ? 'w+' : 'w')
  } else if (num >= 1000) {
    return Math.round(num / 100) / 10 + (plus ? 'k+' : 'k')
  }
  return num
}

export function useGender(type: number) {
  switch (type) {
    case 1:
      return ic_girl
    case 2:
      return ic_boy
    default:
      return ''
  }
}

export function useVipIcon(type: number) {
  switch (type) {
    case 2:
      return ic_vip_zhou
    case 3:
      return ic_vip_yue
    case 4:
      return ic_vip_yj
    case 5:
      return ic_vip_ry
    default:
      return ''
  }
}

export function useTimeFormat(val: any, type = 'MM-DD') {
  return Moment(val).format(type)
}

export function usePreview(index: number, event: any, free?: boolean) {
  const fdoms = event.currentTarget.parentNode
  const doms = fdoms.getElementsByClassName('cover-img')
  if (vipStatus.value || free) {
    setPreview(index, doms)
  } else {
    appStore.commitChangeVipTipTitles('需要会员才能观看哦')
    appStore.commitChangeIsViewVipTip({ v: true, r: false })
  }
}

const setPreview = (index: number, doms: any) => {
  let imgs = []
  for (let item of doms) {
    imgs.push(item.getAttribute('data-src'))
  }
  ImagePreview({
    images: imgs,
    startPosition: index,
  })
}
