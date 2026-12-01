import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['blog.shinobi.jp'] }

// The branded domain, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?blog\.shinobi\.jp$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// A blog serves one feed under every path below: RSS 2.0 at /RSS/, /RSS/200/ and /OPML, RSS 0.91 at
// /RSS/091/, RSS 1.0 at /RSS/100/ and Atom at /ATOM/. The server ignores what follows a feed path,
// so /RSS/200/RSS is the RSS 2.0 feed too.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/RSS/',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/RSS/200/',
      '{scheme}://{host}/RSS/RSS/',
      '{scheme}://{host}/RSS/200/RSS/',
      '{scheme}://{host}/OPML',
      '{scheme}://{host}/RSS/091/',
      '{scheme}://{host}/RSS/091/index.rdf',
    ],
  },
  // The feed names `/atom` as itself.
  { key: 'posts', main: '{scheme}://{host}/atom', format: 'atom' },
  {
    key: 'posts',
    main: '{scheme}://{host}/RSS/100/',
    format: 'rdf',
    aliases: ['{scheme}://{host}/RSS/100/RSS/'],
  },
])

// A blog is a label under the branded domain. Every blog page prints the Ninja Blog banner, whose
// logo loads from the blog's own host, on any of the platform's domains.
const pages = pageRows([
  { key: 'banner', main: '{scheme}://{host}/admin/img/blogheader_logo.png' },
  { key: 'portal', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  { key: 'blog', main: 'https://{blog}.blog.shinobi.jp{/tail*}' },
])

export const shinobiFeeds = defineFeedUrls('shinobi', feeds, {
  hosts,
  lenient: { trailingSlash: true, fixedCase: true },
})

export const shinobiPages = definePageUrls(pages, {
  hosts: pageHosts,
  lenient: { fixedCase: true },
})

export const shinobi = definePlatform({
  hosts,
  feeds: shinobiFeeds,
  pages: shinobiPages,
})
