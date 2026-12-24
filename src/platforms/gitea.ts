import { gitea as feeds } from '../tables/feeds/gitea.js'
import { hosts, gitea as pages } from '../tables/pages/gitea.js'
import { definePlatform } from '../utils/platforms.js'

export const gitea = definePlatform({
  hosts,
  feeds,
  pages,
})
