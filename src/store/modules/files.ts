/*
 * @Author: yin_shi_1251
 * @FilePath: /jianjiao/src/store/modules/files.ts
 * @Date: 2021-10-07 22:08:47
 * @LastEditors: ziqi jhzq12345678
 * @LastEditTime: 2024-12-11 09:11:00
 * @Description:
 */
import store from '/@/store'
import { hotModuleUnregisterModule } from '/@/utils/helper/vuexHelper'
import { VuexModule, getModule, Module, Mutation, Action } from 'vuex-module-decorators'

import ImageWorker from '/@/workers/LoadImage?worker'
import { toRaw } from 'vue'
// @ts-ignore
import yuxStorage from 'yux-storage'
import { useViewWidth } from '/@/hooks/web/useViewWidth'
import defImageSrc from '/@/assets1/images/base_ic_default_video.png'

const FILES_IMAGE_CACHE = 'FILES__IMAGE__CACHE__'

const FILE_KEYS_CACHE = 'FILE__KEYS__CACHE__'

const imageWorker = new ImageWorker()

const imageWidth = useViewWidth()

type FilesType = Map<
  string,
  {
    file: string
    quote: number
  }
>

type FileKeysType = Map<string, number>

interface PostMessageDataType {
  key: string
  file: string
}

let debounceTimer: ReturnType<typeof window.setTimeout>

// 图片最大缓存时间, 1 Day
const maxCacheTime = 1000 * 60 * 60 * 24

yuxStorage.removeItem(FILES_IMAGE_CACHE)

const NAME = 'files'
hotModuleUnregisterModule(NAME)

@Module({ dynamic: true, namespaced: true, store, name: NAME })
class Files extends VuexModule implements VuexModule {
  private fileKeys: FileKeysType = new Map()

  private files: FilesType = new Map()

  get getFileKeys() {
    return this.fileKeys
  }

  get getFiles(): FilesType {
    return this.files
  }

  @Mutation
  commitFileKeys(keys: FileKeysType) {
    this.fileKeys = keys
  }

  @Mutation
  commitFileKey(key: string) {
    this.fileKeys = new Map([...toRaw(this.fileKeys), [key, Date.now()]])
  }

  @Mutation
  commitFiles(files: FilesType) {
    this.files = files
  }

  @Mutation
  commitFile({ key, file }: PostMessageDataType) {
    this.files = new Map([
      ...toRaw(this.files),
      [
        key,
        {
          file,
          quote: 1,
        },
      ],
    ])
  }

  @Action
  async loadLocalFile(key: string) {
    const file = (await yuxStorage.getItem(key)) as string
    if (file) {
      this.commitFile({ key, file })
    }
  }

  @Action
  updateFileQuote({ key, direction = false }: { key: string; direction?: boolean }) {
    const newList = new Map(
      Array.from(toRaw(this.files)).map(([_key, file]) => {
        if (_key === key) {
          file.quote += direction ? 1 : -1
        }
        return [_key, file]
      })
    )

    this.commitFiles(new Map(Array.from(newList).filter(([_, file]) => !!file.quote)))
  }

  @Action
  fetchFile({ key, src, crop = true }: { key: string; src: string; crop?: boolean }) {
    if (!key || !src) return
    if (this.files.has(key)) {
      this.commitFileKey(key)
      this.updateFileQuote({ key, direction: true })
      return
    }
    if (this.fileKeys.has(key)) {
      this.loadLocalFile(key)
      this.commitFileKey(key)
      return
    }
    const baseSrc =  src
    imageWorker.postMessage({
      key,
      src: baseSrc,
    })
  }

  @Action
  updateFiles(file: PostMessageDataType) {
    this.commitFile(file)
    this.commitFileKey(file.key)
    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }

    debounceTimer = setTimeout(() => {
      this.debounceCache()
    }, 1800)
  }

  @Action
  async debounceCache() {
    const localKeys = (await yuxStorage.keys()) as string[]
    const imageKeys = Array.from(toRaw(this.files)).filter(([key]) => !localKeys.includes(key))
    imageKeys.forEach(([key, file]) => yuxStorage.setItem(key, file.file))
    yuxStorage.setItem(FILE_KEYS_CACHE, toRaw(this.fileKeys))
  }

  @Action
  cleanUPExpiredCache(keys: string[]) {
    keys.forEach((key) => yuxStorage.removeItem(key))
  }

  @Action
  async initFileKeys() {
    const keys = ((await yuxStorage.getItem(FILE_KEYS_CACHE)) as FileKeysType) ?? new Map()
    const now = Date.now()
    const newKeys = [] as [string, number][]
    const waitingDeleteions = [] as string[]
    Array.from(keys).forEach(([key, date]) => {
      if (now - date > maxCacheTime) {
        // 缓存超过一天
        waitingDeleteions.push(key)
      } else {
        newKeys.push([key, date])
      }
    })
    this.commitFileKeys(new Map(newKeys))
    this.cleanUPExpiredCache(waitingDeleteions)
    yuxStorage.setItem(FILE_KEYS_CACHE, new Map(newKeys))
  }
}

export const filesStore = getModule<Files>(Files)

imageWorker.addEventListener('message', ({ data }: MessageEvent<PostMessageDataType>) => {
  filesStore.updateFiles(data)
})
