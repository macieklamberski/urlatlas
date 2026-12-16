import { mastodon as feeds } from '../feeds/mastodon.js'
import { mastodon as pages } from '../pages/mastodon.js'
import { definePlatform } from '../utils/platforms.js'

export const mastodon = definePlatform({
  feeds,
  pages,
})
