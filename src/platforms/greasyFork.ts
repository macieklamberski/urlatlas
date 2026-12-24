import { greasyFork as feeds } from '../tables/feeds/greasyFork.js'
import { hosts, greasyFork as pages } from '../tables/pages/greasyFork.js'
import { definePlatform } from '../utils/platforms.js'

export const greasyFork = definePlatform({
  hosts,
  feeds,
  pages,
})
