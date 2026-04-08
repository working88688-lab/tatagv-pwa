/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/vite/plugin/visualizer.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-09-01 22:50:47
 * @Description:
 */
/**
 * Package file volume analysis
 */
import visualizer from 'rollup-plugin-visualizer'
import { isReportMode } from '../../utils'

export function configVisualizerConfig() {
  if (isReportMode()) {
    return visualizer({
      filename: './node_modules/.cache/visualizer/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    }) as Plugin
  }
  return []
}
