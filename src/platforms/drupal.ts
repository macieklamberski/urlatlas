import { drupal as feeds } from '../tables/feeds/drupal.js'
import { drupal as pages } from '../tables/pages/drupal.js'
import { definePlatform } from '../utils/platforms.js'

export const drupal = definePlatform({
  feeds,
  pages,
})
