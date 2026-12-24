import { pika as feeds } from '../tables/feeds/pika.js'
import { hosts, pika as pages } from '../tables/pages/pika.js'
import { definePlatform } from '../utils/platforms.js'

export const pika = definePlatform({
  hosts,
  feeds,
  pages,
})
