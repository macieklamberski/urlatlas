import { poesieRacconti as feeds } from '../tables/feeds/poesieRacconti.js'
import { hosts, poesieRacconti as pages } from '../tables/pages/poesieRacconti.js'
import { definePlatform } from '../utils/platforms.js'

export const poesieRacconti = definePlatform({
  hosts,
  feeds,
  pages,
})
