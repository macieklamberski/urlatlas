import { odoo as feeds } from '../feeds/odoo.js'
import { hosts, odoo as pages } from '../pages/odoo.js'
import { definePlatform } from '../utils/platforms.js'

export const odoo = definePlatform({
  hosts,
  feeds,
  pages,
})
