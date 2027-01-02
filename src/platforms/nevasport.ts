import { nevasport as feeds } from '../tables/feeds/nevasport.js'
import { hosts, nevasport as pages } from '../tables/pages/nevasport.js'
import { definePlatform } from '../utils/platforms.js'

export const nevasport = definePlatform({
  hosts,
  feeds,
  pages,
})
