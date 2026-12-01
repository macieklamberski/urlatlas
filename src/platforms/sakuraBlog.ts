import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['sblo.jp'] }

// A blog on the classic engine answers its feeds over http only: https fails the TLS handshake with
// a certificate that names blog.sakura.ne.jp.
const feeds = feedRows([
  { key: 'posts', main: 'http://{host}/index20.rdf', format: 'rss' },
  // A blog made since the platform's redesign serves its posts at `/rss.xml` alone, and an older
  // blog answers 404 there. A newer blog serves https and redirects http there. No value tells the
  // two engines apart, so a build asks for this row by its variant.
  { key: 'posts', main: 'https://{host}/rss.xml', format: 'rss', variant: 'redesign' },
  { key: 'posts', main: 'http://{host}/index.rdf', format: 'rdf' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const sakuraBlogFeeds = defineFeedUrls('sakura-blog', feeds, { hosts })

export const sakuraBlogPages = definePageUrls(pages, { hosts })

export const sakuraBlog = definePlatform({
  hosts,
  feeds: sakuraBlogFeeds,
  pages: sakuraBlogPages,
})
