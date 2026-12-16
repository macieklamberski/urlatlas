import { drupal as feeds } from '../feeds/drupal.js'
import { drupal as pages } from '../pages/drupal.js'
import { definePlatform } from '../utils/platforms.js'

export const drupal = definePlatform({
  feeds,
  pages,
})
