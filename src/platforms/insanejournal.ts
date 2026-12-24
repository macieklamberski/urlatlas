import { insanejournal as feeds } from '../tables/feeds/insanejournal.js'
import { hosts, insanejournal as pages } from '../tables/pages/insanejournal.js'
import { definePlatform } from '../utils/platforms.js'

export const insanejournal = definePlatform({
  hosts,
  feeds,
  pages,
})
