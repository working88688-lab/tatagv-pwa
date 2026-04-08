import ava from '/@/assets/sys/de_avatar.png'
import avamj from '/@/assets/sys/de_avatar_majia.png'
import img from '/@/assets1/images/base_ic_default_video.png'
import imgmj from '/@/assets1/images/base_ic_default_video_majia.png'
import imgV from '/@/assets1/images/base_ic_default_video_vertical.png'
import imgmjV from '/@/assets1/images/base_ic_default_video_vertical_majia.png'
export function initDefImage(isVertical = false, isAvatar = false): string {
    const isMJ = sessionStorage.getItem('app')
    if (isAvatar) {
        return isMJ ? avamj : ava
    }
    if (isMJ) {
        if (isVertical) return imgmjV
        return imgmj
    } else {
        if (isVertical) return imgV
        return img
    }

}