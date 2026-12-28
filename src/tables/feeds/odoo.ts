import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/odoo.js'

const feeds = feedRows([
  // The feed under a language has its translated posts in that language. Its row sits above the
  // bare one, since a build takes the first row its values fill.
  { key: 'blog', main: '{scheme}://{host}/{language}/blog/{blog}/feed', format: 'atom' },
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}/feed', format: 'atom' },
])

export const odoo = defineFeedUrls('odoo', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true, tenantWww: true },
})
