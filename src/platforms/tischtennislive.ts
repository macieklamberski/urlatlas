import { tischtennislive as feeds } from '../tables/feeds/tischtennislive.js'
import { hosts, tischtennislive as pages } from '../tables/pages/tischtennislive.js'
import { definePlatform } from '../utils/platforms.js'

export const tischtennislive = definePlatform({
  hosts,
  feeds,
  pages,
})
