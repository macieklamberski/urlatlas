import { internetArchive as feeds } from '../tables/feeds/internetArchive.js'
import { hosts, internetArchive as pages } from '../tables/pages/internetArchive.js'
import { definePlatform } from '../utils/platforms.js'

export const internetArchive = definePlatform({
  hosts,
  feeds,
  pages,
})
