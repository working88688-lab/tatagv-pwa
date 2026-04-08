import type { AppRouteModule } from '/@/router/types'
import { LoginPageEnum } from '/@/enums/pageEnum'
import LoginPage from '/@/views/mine/login/index.vue'
const login: AppRouteModule = {
  path: LoginPageEnum.path,
  name: LoginPageEnum.name,
  component: LoginPage,
}

export default login
