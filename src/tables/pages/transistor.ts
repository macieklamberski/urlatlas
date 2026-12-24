import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['transistor.fm'] }

// The feed host serves every show by a slug that is not always the subdomain of its site, as
// `feeds.transistor.fm/build-your-saas` for saas.transistor.fm, so a feed URL names no show page.
const pages = urlRows([
  { key: 'feedHost', main: '{scheme}://feeds.transistor.fm{/tail*}' },
  { key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' },
])

export const transistor = definePageUrls(pages, { hosts })
