import { insanejournal as feeds } from '../feeds/insanejournal.js'
import { hosts, insanejournal as pages } from '../pages/insanejournal.js'
import { definePlatform } from '../utils/platforms.js'

export const insanejournal = definePlatform({
  hosts,
  feeds,
  pages,
})
