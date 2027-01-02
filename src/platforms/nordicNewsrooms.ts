import { nordicNewsrooms as feeds } from '../tables/feeds/nordicNewsrooms.js'
import { hosts, nordicNewsrooms as pages } from '../tables/pages/nordicNewsrooms.js'
import { definePlatform } from '../utils/platforms.js'

export const nordicNewsrooms = definePlatform({
  hosts,
  feeds,
  pages,
})
