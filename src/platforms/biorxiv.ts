import { biorxiv as feeds } from '../tables/feeds/biorxiv.js'
import { hosts, biorxiv as pages } from '../tables/pages/biorxiv.js'
import { definePlatform } from '../utils/platforms.js'

export const biorxiv = definePlatform({
  hosts,
  feeds,
  pages,
})
