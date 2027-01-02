import { podster as feeds } from '../tables/feeds/podster.js'
import { hosts, podster as pages } from '../tables/pages/podster.js'
import { definePlatform } from '../utils/platforms.js'

export const podster = definePlatform({
  hosts,
  feeds,
  pages,
})
