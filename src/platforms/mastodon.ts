import { mastodon as feeds } from '../tables/feeds/mastodon.js'
import { mastodon as pages } from '../tables/pages/mastodon.js'
import { definePlatform } from '../utils/platforms.js'

export const mastodon = definePlatform({
  feeds,
  pages,
})
