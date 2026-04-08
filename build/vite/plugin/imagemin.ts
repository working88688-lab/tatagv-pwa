/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/vite/plugin/imagemin.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: lichunfeng
 * @LastEditTime: 2021-10-23 15:39:54
 * @Description:
 */
// Image resource files used to compress the output of the production environment
// https://github.com/anncwb/vite-plugin-imagemin

import viteImagemin from 'vite-plugin-imagemin'

export function configImageminPlugin() {
  const plugin = viteImagemin({
    gifsicle: {
      optimizationLevel: 7,
      interlaced: false,
    },
    optipng: {
      optimizationLevel: 7,
    },
    mozjpeg: {
      quality: 8,
    },
    pngquant: {
      quality: [0.8, 0.9],
      speed: 4,
    },
    svgo: {
      plugins: [
        {
          name: 'removeViewBox',
          active: false,
        },
        {
          name: 'removeEmptyAttrs',
          active: false,
        },
      ],
    },
    filter: /loginBg.jpg/,
  })
  return plugin
}
