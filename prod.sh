###
 # @Author: yin_shi_1251
 # @FilePath: /new_h5_app/prod.sh
 # @Date: 2021-10-06 12:09:52
 # @LastEditors: zi_qi
 # @LastEditTime: 2023-03-13 15:04:25
 # @Description: 正式环境脚本
###    
 
yarn build
bash zip.sh  

# https://ntw.9qwfhimd1.xyz
scp -P 22335 dist.zip root@54.180.124.199:/web/pak/dist.zip
ssh -p 22335 root@54.180.124.199 "/bin/bash /web/nt_app/update_dist.sh"
