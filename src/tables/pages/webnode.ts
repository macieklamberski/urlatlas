import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

// Webnode's country domains, with `webnode.page` and `webnode.cat`.
export const hosts = { tenant: [getBrandDomainCheck('webnode')] }

// Webnode serves no feed for a slug outside printable ASCII on any spelling.
const asciiSlugRegex = /^[!-~]+$/

const checks = { section: asciiSlugRegex }

// A site on its own domain is read under its origin.
const pages = urlRows([
  // The classic editor loads its client script from Webnode's CDN.
  { key: 'client', main: '{scheme}://d11bh4d8fhuq47.cloudfront.net/_system/client{/tail*}' },
  // Articles, e-shop products and article archives belong to the site, and their slugs can repeat
  // a section's slug.
  { key: 'site', main: '{scheme}://{host}/archive{/tail*}' },
  { key: 'site', main: '{scheme}://{host}/news{/tail*}' },
  { key: 'site', main: '{scheme}://{host}/products{/tail*}' },
  // The built-in list of the site's feeds, with its later pages, as `/rss/newscbm_1/3/`.
  {
    key: 'site',
    main: '{scheme}://{host}/rss/',
    aliases: ['{scheme}://{host}/rss/{list}/{page}/'],
  },
  // The built-in sitemap page at the top is no section: its `/rss/sitemap.xml` is the XML sitemap.
  { key: 'site', main: '{scheme}://{host}/sitemap/' },
  // A section feed is named after the page's last segment at any depth.
  { key: 'section', main: '{scheme}://{host}{/parent*}/{section}/' },
  { key: 'section', main: '{scheme}://{host}/{section}/' },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const webnode = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
