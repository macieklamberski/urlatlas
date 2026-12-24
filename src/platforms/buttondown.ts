import { buttondown as feeds } from '../tables/feeds/buttondown.js'
import { hosts, buttondown as pages } from '../tables/pages/buttondown.js'
import { definePlatform } from '../utils/platforms.js'

export const buttondown = definePlatform({
  hosts,
  feeds,
  pages,
})
