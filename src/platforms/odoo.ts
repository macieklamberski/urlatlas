import { odoo as feeds } from '../tables/feeds/odoo.js'
import { hosts, odoo as pages } from '../tables/pages/odoo.js'
import { definePlatform } from '../utils/platforms.js'

export const odoo = definePlatform({
  hosts,
  feeds,
  pages,
})
