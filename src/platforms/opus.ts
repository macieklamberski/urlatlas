import { opus as feeds } from '../feeds/opus.js'
import { opus as pages } from '../pages/opus.js'
import { definePlatform } from '../utils/platforms.js'

export const opus = definePlatform({
  feeds,
  pages,
})
