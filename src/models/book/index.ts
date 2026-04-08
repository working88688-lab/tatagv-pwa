/*
 * @Author: yin_shi_1251
 * @FilePath: /new_zy_app/src/models/book/index.ts
 * @Date: 2023-02-24 21:34:16
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-02-24 21:34:38
 * @Description:
 */

/** 用户收藏的漫画和小说 */
export interface LikedBookType {
  /** 书籍ID （漫画和小说分别对应的ID） */
  bookId: number
  /** 书架类型 1,漫画 2,小说 */
  bookType: number
  /** 书籍图片（漫画和小说图片） */
  coverImg: string
  /** 书籍名称（漫画名和小说名） */
  title: string
  id: string
}
