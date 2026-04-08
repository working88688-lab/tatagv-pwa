// /*
//  * @Author: yin_shi_1251
//  * @FilePath: /jianjiao/src/hooks/web/useAd.ts
//  * @Date: 2021-12-24 17:24:17
//  * @LastEditors: zi_qi
//  * @LastEditTime: 2022-01-10 20:53:41
//  * @Description:
//  */

// import { computed } from 'vue'
// import { AdPlaceEnum } from '/@/enums/adEnum'
// import { adStore } from '/@/store/modules/ads'
// import { random } from 'lodash-es'

// export function useAd(place: AdPlaceEnum) {
//   const ads = computed(() => adStore.getADS[place] ?? [])
//   const adPlace = computed(() => adStore.getAdPlaces.find((p) => p.adPlaceEnum === place))
//   const ruleIntervalNumIsOddNumber = computed(() => adPlace.value!.ruleIntervalNum % 2 === 1)
//   const half = ruleIntervalNumIsOddNumber.value
//     ? (adPlace.value!.ruleIntervalNum - 1) / 2
//     : adPlace.value!.ruleIntervalNum / 2
//   const getWeightAd = () => ads.value[random(0, ads.value.length - 1)]
//   const isViewAdCell = (idx: number, isLeft?: boolean) => {
//     if (isLeft === undefined) {
//       return !!ads.value.length && (idx + 1) % adPlace.value!.ruleIntervalNum === 0
//     }
//     let index = 0
//     if (isLeft) {
//       index = idx + (ruleIntervalNumIsOddNumber ? 1 : 0) + half
//     } else {
//       index = idx + (ruleIntervalNumIsOddNumber ? 0 : 1) + half
//     }
//     return !!ads.value.length && index % adPlace.value!.ruleIntervalNum === 0
//   }

//   return {
//     ads,
//     adPlace,
//     ruleIntervalNumIsOddNumber,
//     getWeightAd,
//     isViewAdCell,
//   }
// }
