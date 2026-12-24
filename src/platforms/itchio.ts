import { itchio as feeds } from '../tables/feeds/itchio.js'
import { hosts, itchio as pages, sections, sorts } from '../tables/pages/itchio.js'
import { definePlatform } from '../utils/platforms.js'

export const itchio = definePlatform({
  hosts,
  feeds,
  pages,
  values: { section: sections, sort: sorts },
})
