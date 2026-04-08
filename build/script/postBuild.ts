/*
 * @Author: yin_shi_1251
 * @FilePath: /avfan/build/script/postBuild.ts
 * @Date: 2021-09-01 21:16:23
 * @LastEditors: yin_shi_1251
 * @LastEditTime: 2021-10-11 17:03:45
 * @Description:
 */
// #!/usr/bin/env node

import { runBuildConfig } from './buildConf'
import chalk from 'chalk'

import pkg from '../../package.json'

export const runBuild = async () => {
  try {
    const argvList = process.argv.splice(2)

    // Generate configuration file
    if (!argvList.includes('disabled-config')) {
      await runBuildConfig()
    }

    console.log(`✨ ${chalk.cyan(`[${pkg.name}]`)}` + ' - build successfully!')
  } catch (error) {
    console.log(chalk.red('vite build error:\n' + error))
    process.exit(1)
  }
}
runBuild()
