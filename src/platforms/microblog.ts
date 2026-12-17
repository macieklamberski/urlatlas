import { microblog as feeds } from '../feeds/microblog.js'
import { hosts, microblog as pages } from '../pages/microblog.js'
import { definePlatform } from '../utils/platforms.js'

export const microblog = definePlatform({
  hosts,
  feeds,
  pages,
})
