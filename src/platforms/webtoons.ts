import { webtoons as feeds } from '../feeds/webtoons.js'
import { hosts, webtoons as pages } from '../pages/webtoons.js'
import { definePlatform } from '../utils/platforms.js'

export const webtoons = definePlatform({
  hosts,
  feeds,
  pages,
})
