import { theOpenJournals as feeds } from '../tables/feeds/theOpenJournals.js'
import { hosts, theOpenJournals as pages } from '../tables/pages/theOpenJournals.js'
import { definePlatform } from '../utils/platforms.js'

export const theOpenJournals = definePlatform({
  hosts,
  feeds,
  pages,
})
