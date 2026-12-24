import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// HubSpot's site hosts: hs-sites.com, a region suffix such as hs-sites-eu1.com, and hs-sitesqa.com.
export const hosts = { tenant: [/^hs-sites(?:-[a-z]{2}\d|qa)?\.com$/] }

// A listing sits behind the blog root, which a read takes as `base`. With no root given, the first
// segment names the blog, and with one given, every other page under it is the blog's.
const pages = urlRows([
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{name}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{name}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/topic/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/{blog}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const hubspot = definePageUrls(pages, { hosts, lenient: { textCase: true } })
