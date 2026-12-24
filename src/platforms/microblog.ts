import { microblog as feeds } from '../tables/feeds/microblog.js'
import { hosts, microblog as pages } from '../tables/pages/microblog.js'
import { definePlatform } from '../utils/platforms.js'

export const microblog = definePlatform({
  hosts,
  feeds,
  pages,
})
