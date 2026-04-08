import { onMounted, onUnmounted, unref, type Ref } from 'vue'
import type { AdvertisementInfo } from '/@/models/ads'
import { adReportStore } from '/@/modules/dataReport/adReportStore'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

interface UseAdExposureOptions {
  ad: AdvertisementInfo
  elRef: Ref<HTMLElement | undefined>
  route: RouteLocationNormalizedLoaded
  rootMargin?: string
  once?: boolean
}

export function useAdExposure({
  ad,
  elRef,
  route,
  rootMargin = '0px 0px 50px 0px',
  once = false,
}: UseAdExposureOptions) {
  let observer: IntersectionObserver | null = null
  let reported = false

  const report = () => {
    if (reported) return
    reported = true

    adReportStore.commitReportAdList({
      ...ad,
      page_key: route.name as string,
      page_name: route.name as string,
    })
  }

  onMounted(() => {
    const el = unref(elRef)
    if (!el || !ad?.adInformation?.adImagePath) return

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          report()
          if (once && observer && el) {
            observer.unobserve(el)
          }
        }
      },
      { rootMargin }
    )

    observer.observe(el)
  })

  onUnmounted(() => {
    const el = unref(elRef)
    if (observer && el) {
      observer.unobserve(el)
    }
    observer?.disconnect()
    observer = null
  })
}
