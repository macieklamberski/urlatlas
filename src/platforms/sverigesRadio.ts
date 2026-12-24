import { sverigesRadio as feeds } from '../tables/feeds/sverigesRadio.js'
import { hosts, sverigesRadio as pages } from '../tables/pages/sverigesRadio.js'
import { definePlatform } from '../utils/platforms.js'

export const sverigesRadio = definePlatform({
  hosts,
  feeds,
  pages,
})
