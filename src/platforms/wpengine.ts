import { wpengine as feeds } from '../tables/feeds/wpengine.js'
import { hosts, wpengine as pages } from '../tables/pages/wpengine.js'
import { definePlatform } from '../utils/platforms.js'

// A WP Engine site is a WordPress site on a WP Engine domain, so it serves WordPress's feeds and
// reads its pages as WordPress does.
export const wpengine = definePlatform({
  hosts,
  feeds,
  pages,
})
