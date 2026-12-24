import { xenforo as feeds } from '../tables/feeds/xenforo.js'
import { xenforo as pages } from '../tables/pages/xenforo.js'
import { definePlatform } from '../utils/platforms.js'

export const xenforo = definePlatform({
  feeds,
  pages,
})
