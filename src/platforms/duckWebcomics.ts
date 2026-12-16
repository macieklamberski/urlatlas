import { duckWebcomics as feeds } from '../feeds/duckWebcomics.js'
import { hosts, duckWebcomics as pages } from '../pages/duckWebcomics.js'
import { definePlatform } from '../utils/platforms.js'

export const duckWebcomics = definePlatform({
  hosts,
  feeds,
  pages,
})
