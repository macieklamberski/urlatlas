import { applePodcasts as feeds } from '../feeds/applePodcasts.js'
import { hosts, applePodcasts as pages } from '../pages/applePodcasts.js'
import { definePlatform } from '../utils/platforms.js'

export const applePodcasts = definePlatform({
  hosts,
  feeds,
  pages,
})
