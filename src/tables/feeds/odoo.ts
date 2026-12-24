import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/odoo.js'

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}/feed', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/{language}/blog/{blog}/feed', format: 'atom' },
])

export const odoo = defineFeedUrls('odoo', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true, tenantWww: true },
})
