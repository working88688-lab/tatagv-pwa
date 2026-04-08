/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/getConfigFileName.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-02 11:21:57
 * @Description:
 */
/**
 * Get the configuration file variable name
 * @param env
 */
export const getConfigFileName = (env: Record<string, any>) => {
  return `__PRODUCTION__${env.VITE_GLOB_APP_SHORT_NAME || '__APP'}__CONF__`
    .toUpperCase()
    .replace(/\s/g, '')
}
