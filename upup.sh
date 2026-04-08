###
 # @Author: yin_shi_1251
 # @FilePath: /nantong_app/upup.sh
 # @Date: 2021-10-06 12:10:47
 # @LastEditors: yin_shi_1251
 # @LastEditTime: 2023-03-29 15:12:48
 # @Description: 
### 
yarn
yarn build
bash zip.sh
# test up 
scp -P 22335 dist.zip root@118.107.45.22:/web/pak/dist.zip
ssh -p 22335 root@118.107.45.22 "/bin/bash /web/nt_app/update_dist.sh"
# prod up
scp -P 22335 dist.zip root@54.180.124.199:/web/pak/dist.zip
ssh -p 22335 root@54.180.124.199 "/bin/bash /web/nt_app/update_dist.sh"
