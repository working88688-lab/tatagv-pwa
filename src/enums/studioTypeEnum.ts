/*
 * @Author: ZhangXin
 * @Date: 2022-07-05 21:01:03
 * @LastEditors: ZhangXin
 * @LastEditTime: 2022-07-06 11:10:48
 * @FilePath: /occident_app/src/enums/studioTypeEnum.ts
 * @Description:
 */

import StudioIcon from '/@/assets/TV/TV_video_source_mark_studio_icon.png'
import ActorIcon from '/@/assets/TV/TV_video_source_mark_amateur_icon.png'

export enum StudioTypeEnum {
  // 工作室
  STUDIO = 1,
  // 女优
  ACTRESS,
  // 男优
  ACTOR,
}

export namespace StudioTypeEnum {
  export function getTypeIconSrc(type?: StudioTypeEnum): string {
    switch (type) {
      case StudioTypeEnum.STUDIO:
        return StudioIcon
      case StudioTypeEnum.ACTRESS:
        return ActorIcon
      case StudioTypeEnum.ACTOR:
        return ActorIcon
      default:
        return ''
    }
  }
}
