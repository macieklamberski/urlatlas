import { pika as feeds } from '../feeds/pika.js'
import { hosts, pika as pages } from '../pages/pika.js'
import { definePlatform } from '../utils/platforms.js'

export const pika = definePlatform({
  hosts,
  feeds,
  pages,
})
