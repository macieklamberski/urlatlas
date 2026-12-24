import { posthaven as feeds } from '../tables/feeds/posthaven.js'
import { hosts, posthaven as pages } from '../tables/pages/posthaven.js'
import { definePlatform } from '../utils/platforms.js'

export const posthaven = definePlatform({
  hosts,
  feeds,
  pages,
})
