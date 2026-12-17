import { gitea as feeds } from '../feeds/gitea.js'
import { hosts, gitea as pages } from '../pages/gitea.js'
import { definePlatform } from '../utils/platforms.js'

export const gitea = definePlatform({
  hosts,
  feeds,
  pages,
})
