import { note as feeds } from '../feeds/note.js'
import { hosts, note as pages } from '../pages/note.js'
import { definePlatform } from '../utils/platforms.js'

export const note = definePlatform({
  hosts,
  feeds,
  pages,
})
