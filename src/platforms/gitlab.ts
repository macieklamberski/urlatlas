import { gitlab as feeds } from '../tables/feeds/gitlab.js'
import { hosts, gitlab as pages } from '../tables/pages/gitlab.js'
import { definePlatform } from '../utils/platforms.js'

export const gitlab = definePlatform({
  hosts,
  feeds,
  pages,
})
