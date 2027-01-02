import { hackerPublicRadio as feeds } from '../tables/feeds/hackerPublicRadio.js'
import { hosts, hackerPublicRadio as pages } from '../tables/pages/hackerPublicRadio.js'
import { definePlatform } from '../utils/platforms.js'

export const hackerPublicRadio = definePlatform({
  hosts,
  feeds,
  pages,
})
