import { academicTorrents as feeds } from '../tables/feeds/academicTorrents.js'
import { hosts, academicTorrents as pages } from '../tables/pages/academicTorrents.js'
import { definePlatform } from '../utils/platforms.js'

export const academicTorrents = definePlatform({
  hosts,
  feeds,
  pages,
})
