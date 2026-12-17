import { goodreads as feeds } from '../feeds/goodreads.js'
import { hosts, goodreads as pages } from '../pages/goodreads.js'
import { definePlatform } from '../utils/platforms.js'

export const goodreads = definePlatform({
  hosts,
  feeds,
  pages,
})
