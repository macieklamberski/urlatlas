import { cargo as feeds } from '../tables/feeds/cargo.js'
import { hosts, cargo as pages } from '../tables/pages/cargo.js'
import { definePlatform } from '../utils/platforms.js'

export const cargo = definePlatform({
  hosts,
  feeds,
  pages,
})
