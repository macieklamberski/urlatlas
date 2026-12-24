import { kickstarter as feeds } from '../tables/feeds/kickstarter.js'
import { hosts, kickstarter as pages } from '../tables/pages/kickstarter.js'
import { definePlatform } from '../utils/platforms.js'

export const kickstarter = definePlatform({
  hosts,
  feeds,
  pages,
})
