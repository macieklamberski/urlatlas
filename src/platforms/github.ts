import { github as feeds } from '../tables/feeds/github.js'
import { hosts, github as pages } from '../tables/pages/github.js'
import { definePlatform } from '../utils/platforms.js'

export const github = definePlatform({
  hosts,
  feeds,
  pages,
})
