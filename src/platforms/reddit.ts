import { reddit as feeds } from '../tables/feeds/reddit.js'
import { hosts, reddit as pages } from '../tables/pages/reddit.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated Reddit retired its feeds, every subreddit feed answers 404. */
export const reddit = definePlatform({
  hosts,
  feeds,
  pages,
})
