import { applePodcasts as feeds } from '../tables/feeds/applePodcasts.js'
import { hosts, applePodcasts as pages } from '../tables/pages/applePodcasts.js'
import { definePlatform } from '../utils/platforms.js'

export const applePodcasts = definePlatform({
  hosts,
  feeds,
  pages,
})
