import { hypothesis as feeds } from '../tables/feeds/hypothesis.js'
import { hosts, hypothesis as pages } from '../tables/pages/hypothesis.js'
import { definePlatform } from '../utils/platforms.js'

export const hypothesis = definePlatform({
  hosts,
  feeds,
  pages,
})
