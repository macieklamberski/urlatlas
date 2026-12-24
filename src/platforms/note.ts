import { note as feeds } from '../tables/feeds/note.js'
import { hosts, note as pages } from '../tables/pages/note.js'
import { definePlatform } from '../utils/platforms.js'

export const note = definePlatform({
  hosts,
  feeds,
  pages,
})
