import { goodreads as feeds } from '../feeds/goodreads.js'
import { hosts, goodreads as pages } from '../pages/goodreads.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated Goodreads retired its feeds, every list_rss url answers 404. */
export const goodreads = definePlatform({
  hosts,
  feeds,
  pages,
  deprecated: {
    reason: 'Goodreads retired its feeds, every list_rss url answers 404.',
    date: '2026-12-17',
  },
})
