import { arxiv as feeds } from '../tables/feeds/arxiv.js'
import { hosts, arxiv as pages } from '../tables/pages/arxiv.js'
import { definePlatform } from '../utils/platforms.js'

export const arxiv = definePlatform({
  hosts,
  feeds,
  pages,
})
