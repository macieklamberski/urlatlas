import { podcastMirror as feeds } from '../tables/feeds/podcastMirror.js'
import { hosts, podcastMirror as pages } from '../tables/pages/podcastMirror.js'
import { definePlatform } from '../utils/platforms.js'

export const podcastMirror = definePlatform({
  hosts,
  feeds,
  pages,
})
