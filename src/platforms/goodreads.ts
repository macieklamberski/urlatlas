import { goodreads as feeds } from '../tables/feeds/goodreads.js'
import { hosts, goodreads as pages } from '../tables/pages/goodreads.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated Goodreads retired its feeds, every list_rss url answers 404. */
export const goodreads = definePlatform({
  hosts,
  feeds,
  pages,
})
