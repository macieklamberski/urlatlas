import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['podomatic.com', 'www.podomatic.com'], tenant: ['podomatic.com'] }

// The directory on the apex lists a show at /podcasts/{show}. The show sits on its own subdomain.
const pages = urlRows([
  { key: 'podcast', main: '{scheme}://{show}.{domain}{/tail*}' },
  { key: 'podcast', main: '{scheme}://www.podomatic.com/podcasts/{show}{/tail*}' },
])

export const podomatic = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  lenient: { textCase: true },
})
