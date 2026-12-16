import { greasyFork as feeds } from '../feeds/greasyFork.js'
import { hosts, greasyFork as pages } from '../pages/greasyFork.js'
import { definePlatform } from '../utils/platforms.js'

export const greasyFork = definePlatform({
  hosts,
  feeds,
  pages,
})
