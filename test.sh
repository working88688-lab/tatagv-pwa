###
 # @Author: yin_shi_1251
 # @FilePath: /nantong_app/test.sh
 # @Date: 2021-09-28 15:04:29
 # @LastEditors: zi_qi
 # @LastEditTime: 2023-03-08 10:38:12
 # @Description:   
###         
#  https://ntapp.sexbar.site
yarn
yarn build
bash zip.sh  
 
scp -P 22335 dist.zip root@118.107.45.22:/web/pak/dist.zip
ssh -p 22335 root@118.107.45.22 "/bin/bash /web/nt_app/update_dist.sh"
