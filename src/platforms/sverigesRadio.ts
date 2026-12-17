import { sverigesRadio as feeds } from '../feeds/sverigesRadio.js'
import { hosts, sverigesRadio as pages } from '../pages/sverigesRadio.js'
import { definePlatform } from '../utils/platforms.js'

export const sverigesRadio = definePlatform({
  hosts,
  feeds,
  pages,
})
