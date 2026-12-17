import { shaarli as feeds } from '../feeds/shaarli.js'
import { shaarli as pages } from '../pages/shaarli.js'
import { definePlatform } from '../utils/platforms.js'

export const shaarli = definePlatform({
  feeds,
  pages,
})
