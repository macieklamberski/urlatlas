import { posthaven as feeds } from '../feeds/posthaven.js'
import { hosts, posthaven as pages } from '../pages/posthaven.js'
import { definePlatform } from '../utils/platforms.js'

export const posthaven = definePlatform({
  hosts,
  feeds,
  pages,
})
