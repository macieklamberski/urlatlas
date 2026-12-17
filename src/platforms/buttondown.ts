import { buttondown as feeds } from '../feeds/buttondown.js'
import { hosts, buttondown as pages } from '../pages/buttondown.js'
import { definePlatform } from '../utils/platforms.js'

export const buttondown = definePlatform({
  hosts,
  feeds,
  pages,
})
