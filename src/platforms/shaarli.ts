import { shaarli as feeds } from '../tables/feeds/shaarli.js'
import { shaarli as pages } from '../tables/pages/shaarli.js'
import { definePlatform } from '../utils/platforms.js'

export const shaarli = definePlatform({
  feeds,
  pages,
})
