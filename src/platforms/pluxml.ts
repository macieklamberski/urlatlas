import { pluxml as feeds } from '../tables/feeds/pluxml.js'
import { pluxml as pages } from '../tables/pages/pluxml.js'
import { definePlatform } from '../utils/platforms.js'

export const pluxml = definePlatform({
  feeds,
  pages,
})
