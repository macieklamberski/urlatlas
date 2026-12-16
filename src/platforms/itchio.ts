import { itchio as feeds } from '../feeds/itchio.js'
import { hosts, itchio as pages, sections, sorts } from '../pages/itchio.js'
import { definePlatform } from '../utils/platforms.js'

export const itchio = definePlatform({
  hosts,
  feeds,
  pages,
  values: { section: sections, sort: sorts },
})
