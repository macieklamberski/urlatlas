import { reddit as feeds } from '../feeds/reddit.js'
import { hosts, reddit as pages } from '../pages/reddit.js'
import { definePlatform } from '../utils/platforms.js'

/** @deprecated Reddit retired its feeds, every subreddit feed answers 404. */
export const reddit = definePlatform({
  hosts,
  feeds,
  pages,
  deprecated: {
    reason: 'Reddit retired its feeds, every subreddit feed answers 404.',
    date: '2026-12-17',
  },
})
