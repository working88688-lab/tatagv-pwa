/*
 * @Author: yin_shi_1251
 * @FilePath: /nantong_app/src/views/wonderful/hooks/index.ts
 * @Date: 2023-03-23 17:33:55
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2023-03-23 17:45:20
 * @Description:
 */
import { useFetchAttenuser } from '/@/apiFetchHooks/user'
import { useFetchCancelFavoritesVideo, useFetchFavoritesVideo } from '/@/apiFetchHooks/video/like'
import { VideoType } from '/@/models/video'

const { run: sureFavority } = useFetchFavoritesVideo()
const { run: cancleFavority } = useFetchCancelFavoritesVideo()
const { run: attention } = useFetchAttenuser()

export async function useFetchChangeLike(target: VideoType) {
  if (!target) return

  const { videoId } = target

  if (target.isFavorite) {
    try {
      await cancleFavority({ videoIds: [videoId] })
      target.isFavorite = false
      target.fakeFavorites -= 1
    } catch (error) {
      console.error(error)
    }
    return
  }

  try {
    await sureFavority({ videoId })
    target.isFavorite = true
    target.fakeFavorites += 1
  } catch (error) {
    console.error(error)
  }
}

export async function useFetchChangeAttention(target: VideoType) {
  if (!target) return
  try {
    await attention({
      toUserId: target.userId,
      attention: !target.attention,
    })
    target.attention = !target.attention
  } catch (error) {
    console.log(error)
  }
}
