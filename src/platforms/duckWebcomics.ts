import { duckWebcomics as feeds } from '../tables/feeds/duckWebcomics.js'
import { hosts, duckWebcomics as pages } from '../tables/pages/duckWebcomics.js'
import { definePlatform } from '../utils/platforms.js'

export const duckWebcomics = definePlatform({
  hosts,
  feeds,
  pages,
})
