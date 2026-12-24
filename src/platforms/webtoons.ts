import { webtoons as feeds } from '../tables/feeds/webtoons.js'
import { hosts, webtoons as pages } from '../tables/pages/webtoons.js'
import { definePlatform } from '../utils/platforms.js'

export const webtoons = definePlatform({
  hosts,
  feeds,
  pages,
})
